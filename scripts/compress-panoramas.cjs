// One-time optimizer for heavy panoramic images. Runs in GitHub Actions
// on a review branch so optimized image bytes can be checked in and reviewed.
// The original binary files remain recoverable in the repository history.
const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');
const files = [
  'Arco di Enea.jpg',
  'san-nicola.jpg',
  'centro storico.jpg',
  'Torre Crawford.jpg',
  'golfo.jpg',
  'arcomagno1.jpg',
  'san-nicola2.jpg',
  'scalette arcomagno.jpg',
  'Qcece.jpg',
];

(async () => {
  let totalBefore = 0;
  let totalAfter = 0;
  for (const name of files) {
    const file = path.resolve(__dirname, '../public/images', name);
    const input = await fs.readFile(file);
    const metadata = await sharp(input).metadata();
    if (metadata.format !== 'jpeg') {
      throw new Error('Unexpected non-JPEG image: ' + name);
    }
    const candidate = await sharp(input)
      .rotate()
      .resize({ width: 1800, height: 1400, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true, progressive: true })
      .toBuffer();
    const output = candidate.length < input.length ? candidate : input;
    if (output !== input) await fs.writeFile(file, output);
    totalBefore += input.length;
    totalAfter += output.length;
    console.log(name + ': ' + (input.length / 1024).toFixed(0) + ' KiB -> ' + (output.length / 1024).toFixed(0) + ' KiB');
  }
  console.log('Total: ' + (totalBefore / 1048576).toFixed(2) + ' MiB -> ' + (totalAfter / 1048576).toFixed(2) + ' MiB');
})().catch(err => { console.error(err); process.exitCode = 1; });
