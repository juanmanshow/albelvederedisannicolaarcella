// Resize oversized transparent PNG assets before the Next.js static export.
// Pure Node.js: no external packages or changes to the original files in Git.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const ROOT = path.resolve(__dirname, '..');
const SIG = Buffer.from([137,80,78,71,13,10,26,10]);

function crc32(data) {
  let n = 0xffffffff;
  for (const byte of data) {
    n ^= byte;
    for (let k = 0; k < 8; k++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
  }
  return (n ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const name = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4), crc = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([len,name,data,crc]);
}
function paeth(a,b,c) {
  const p = a+b-c, aa=Math.abs(p-a),bb=Math.abs(p-b),cc=Math.abs(p-c);
  return aa<=bb&&aa<=cc?a:bb<=cc?b:c;
}
function decodePng(bytes) {
  if (!bytes.subarray(0,8).equals(SIG)) throw Error('Expected PNG');
  let width,height,depth,type,interlace;
  const compressed=[];
  for (let pos=8;pos<bytes.length;) {
    const n=bytes.readUInt32BE(pos), name=bytes.toString('ascii',pos+4,pos+8);
    const data=bytes.subarray(pos+8,pos+8+n);
    if (name==='IHDR') {
      width=data.readUInt32BE(0);height=data.readUInt32BE(4);
      depth=data[8];type=data[9];interlace=data[12];
    }
    if (name==='IDAT') compressed.push(data);
    pos+=n+12;
    if (name==='IEND') break;
  }
  if (!width||!height||depth!==8||type!==6||interlace!==0)
    throw Error('Unsupported PNG format; expected 8-bit noninterlaced RGBA');
  const raw=zlib.inflateSync(Buffer.concat(compressed));
  const stride=width*4, out=Buffer.alloc(height*stride);
  if (raw.length!==(stride+1)*height) throw Error('Unexpected image scanline size');
  for(let y=0;y<height;y++) {
    const start=y*(stride+1),filter=raw[start],outStart=y*stride;
    if(filter>4)throw Error('Unknown PNG filter');
    for(let i=0;i<stride;i++) {
      const a=i>=4?out[outStart+i-4]:0;
      const b=y?out[outStart+i-stride]:0;
      const c=y&&i>=4?out[outStart+i-stride-4]:0;
      const pred=filter===1?a:filter===2?b:filter===3?Math.floor((a+b)/2):filter===4?paeth(a,b,c):0;
      out[outStart+i]=(raw[start+i+1]+pred)&255;
    }
  }
  return {width,height,rgba:out};
}
function shrink(src,maxSide) {
  const {width,height,rgba}=src, ratio=Math.min(1,maxSide/Math.max(width,height));
  const w=Math.max(1,Math.round(width*ratio)),h=Math.max(1,Math.round(height*ratio));
  const data=Buffer.alloc(w*h*4);
  for(let y=0;y<h;y++) {
    const ya=Math.floor(y*height/h),yb=Math.ceil((y+1)*height/h);
    for(let x=0;x<w;x++) {
      const xa=Math.floor(x*width/w),xb=Math.ceil((x+1)*width/w);
      let sr=0,sg=0,sb=0,sa=0;
      const n=(yb-ya)*(xb-xa);
      for(let sy=ya;sy<yb;sy++)for(let sx=xa;sx<xb;sx++) {
        const p=(sy*width+sx)*4,a=rgba[p+3];
        sa+=a;sr+=rgba[p]*a;sg+=rgba[p+1]*a;sb+=rgba[p+2]*a;
      }
      const p=(y*w+x)*4;
      data[p]=sa?Math.round(sr/sa):0;
      data[p+1]=sa?Math.round(sg/sa):0;
      data[p+2]=sa?Math.round(sb/sa):0;
      data[p+3]=Math.round(sa/n);
    }
  }
  return {width:w,height:h,rgba:data};
}
function encodePng(img) {
  const {width,height,rgba}=img;
  const header=Buffer.alloc(13);
  header.writeUInt32BE(width,0);header.writeUInt32BE(height,4);
  header[8]=8;header[9]=6;
  const stride=width*4,scanlines=Buffer.alloc((stride+1)*height);
  for(let y=0;y<height;y++)rgba.copy(scanlines,y*(stride+1)+1,y*stride,(y+1)*stride);
  return Buffer.concat([SIG,chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(scanlines,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
function encodeIco(source) {
  const sizes=[16,32,48,64];
  const images=sizes.map(s=>encodePng(shrink(source,s)));
  const head=Buffer.alloc(6+sizes.length*16);
  head.writeUInt16LE(1,2);head.writeUInt16LE(sizes.length,4);
  let offset=head.length;
  for(let i=0;i<sizes.length;i++) {
    const p=6+i*16;
    head[p]=sizes[i];head[p+1]=sizes[i];
    head.writeUInt16LE(1,p+4);head.writeUInt16LE(32,p+6);
    head.writeUInt32LE(images[i].length,p+8);
    head.writeUInt32LE(offset,p+12);
    offset+=images[i].length;
  }
  return Buffer.concat([head,...images]);
}
function optimize(relative,maxSide) {
  const full=path.join(ROOT,relative);
  const original=fs.readFileSync(full);
  const source=decodePng(original),optimized=encodePng(shrink(source,maxSide));
  if(optimized.length<original.length)fs.writeFileSync(full,optimized);
  console.log(relative+': '+Math.round(original.length/1024)+' -> '+Math.round(Math.min(original.length,optimized.length)/1024)+' KiB');
  return source;
}
optimize('public/images/logo-dark.png',192);
optimize('public/images/logo-white.png',192);
const icon=optimize('public/images/icon.png',256);
optimize('public/images/whatsapp.png',96);
fs.writeFileSync(path.join(ROOT,'public/apple-touch-icon.png'),encodePng(shrink(icon,180)));
const favicon=encodeIco(icon);
fs.writeFileSync(path.join(ROOT,'app/favicon.ico'),favicon);
fs.writeFileSync(path.join(ROOT,'public/favicon.ico'),favicon);
console.log('favicon.ico: '+Math.round(favicon.length/1024)+' KiB (real ICO)');
