import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function EnglishLegalPage() {
  return (
    <>
      <header className="nav scrolled">
        <Link href="/en" className="brand">
          <img src="/images/logo-dark.png" alt="Al Belvedere logo" className="brandLogo" />
          <div className="brandText"><span className="brandTitle">Al Belvedere di San Nicola Arcella</span></div>
        </Link>
        <LanguageSwitcher page="/cookie-policy" language="en" />
      </header>
      <main style={{maxWidth:'900px',margin:'0 auto',padding:'140px 24px 100px',lineHeight:1.8,color:'#223238'}}>
        <p style={{textTransform:'uppercase',letterSpacing:'0.18em',fontSize:'13px',marginBottom:'18px'}}> Cookie Notice </p>
        <h1 style={{fontFamily:'Georgia, serif',fontSize:'clamp(38px, 7vw, 64px)',lineHeight:1,marginBottom:'42px'}}>Cookie Notice</h1>
        
<p>This Cookie Notice explains the use of cookies by the “Al Belvedere di San Nicola Arcella” website, in accordance with Regulation (EU) 2016/679 (GDPR) and applicable Italian legislation.</p>
<h2 style={sectionTitle}>1. What are cookies?</h2>
<p>Cookies are small text files sent to your device by websites you visit. They are stored by your browser and may be read again during subsequent visits. Depending on their function, cookies may be technical, statistical or related to profiling.</p>
<h2 style={sectionTitle}>2. Cookies used by this website</h2>
<p>This website uses only technical cookies required for correct operation and security. According to the current website policy, it does not use:</p>
<ul style={listStyle}><li>profiling cookies;</li><li>advertising cookies;</li><li>remarketing services;</li><li>statistics or analytics tracking services;</li><li>third-party cookies for marketing purposes.</li></ul>
<h2 style={sectionTitle}>3. Technical cookies</h2>
<p>Technical cookies are required to ensure that the website works properly, to protect browsing security and to deliver the services requested by visitors. They do not require prior consent.</p>
<h2 style={sectionTitle}>4. Hosting and technical infrastructure</h2>
<p>The website may use hosting and content delivery network (CDN) providers which may set strictly necessary technical cookies for security and performance purposes.</p>
<h2 style={sectionTitle}>5. Managing cookies</h2>
<p>You may manage, restrict or disable cookies through your browser&apos;s settings. Disabling essential technical cookies may affect website functionality.</p>
<h2 style={sectionTitle}>6. Changes to this notice</h2>
<p>This notice may be amended to reflect changes in law or website services. Please refer to this page for the latest information.</p>
        <p style={{marginTop:'54px',opacity:0.6}}>Last updated: May 2026</p>
        <p><Link href="/en">Return to home</Link></p>
      </main>
    </>
  );
}

const sectionTitle = {
  fontFamily: 'Georgia, serif',
  fontSize: '34px',
  marginTop: '54px',
  marginBottom: '18px',
};
const listStyle = {
  paddingLeft: '22px',
  marginTop: '12px',
};

