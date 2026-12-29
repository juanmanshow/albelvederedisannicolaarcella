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
        <LanguageSwitcher page="/privacy-policy" language="en" />
      </header>
      <main style={{maxWidth:'900px',margin:'0 auto',padding:'140px 24px 100px',lineHeight:1.8,color:'#223238'}}>
        <p style={{textTransform:'uppercase',letterSpacing:'0.18em',fontSize:'13px',marginBottom:'18px'}}> Privacy Notice </p>
        <h1 style={{fontFamily:'Georgia, serif',fontSize:'clamp(38px, 7vw, 64px)',lineHeight:1,marginBottom:'42px'}}>Privacy Notice</h1>
        
<p>This notice describes how the website “Al Belvedere di San Nicola Arcella” handles personal data provided by visitors and people contacting the accommodation by email, telephone or WhatsApp.</p>
<p>Personal data is processed in accordance with Regulation (EU) 2016/679 (GDPR) and applicable Italian data-protection legislation.</p>
<h2 style={sectionTitle}>1. Data controller</h2>
<p>The data controller is:<br/><strong>Giovanni Esposito<br/>Al Belvedere di San Nicola Arcella</strong><br/>Corso Umberto I, 12<br/>87020 San Nicola Arcella (CS), Italy<br/>Email: giovanniesposito99.ge@gmail.com<br/>Phone: +39 348 572 1282</p>
<h2 style={sectionTitle}>2. Categories of data collected</h2>
<p>The website does not collect personal data through registration forms or profiling tools. However, information may be processed when visitors voluntarily contact us by email, phone or WhatsApp, or request details about availability and accommodation.</p>
<p>This information may include:</p>
<ul style={listStyle}><li>first and last name;</li><li>telephone number;</li><li>email address;</li><li>information about the requested or booked stay;</li><li>any additional information voluntarily provided.</li></ul>
<h2 style={sectionTitle}>3. Purposes of processing</h2>
<p>Personal data is processed to respond to enquiries, manage bookings and stays, meet fiscal and legal obligations, comply with Italian public-safety requirements for hospitality and communicate with guests.</p>
<h2 style={sectionTitle}>4. Legal basis</h2>
<p>Processing is based on pre-contractual or contractual measures requested by the visitor, compliance with legal obligations and the controller&apos;s legitimate interest in managing communications.</p>
<h2 style={sectionTitle}>5. Processing methods and security</h2>
<p>Data is processed using electronic and digital tools with appropriate security measures aimed at preventing unauthorised access, disclosure, alteration or destruction.</p>
<h2 style={sectionTitle}>6. Data retention</h2>
<p>Data is kept only for as long as necessary for the purposes for which it was collected, subject to applicable legal retention obligations.</p>
<h2 style={sectionTitle}>7. Data sharing</h2>
<p>Data may be shared with technical service providers, hosting providers or advisers only where required for website and accommodation management and in accordance with applicable law. Personal data is not sold or disclosed to third parties for marketing.</p>
<h2 style={sectionTitle}>8. Cookies</h2>
<p>According to the current website policy, the website uses only technical cookies needed for its operation, and does not use third-party marketing, profiling or statistical analytics tools.</p>
<h2 style={sectionTitle}>9. Your rights</h2>
<p>Under Articles 15 and following of the GDPR, you may request access to your data, correction or updating, deletion, restriction of processing, or object to processing. You may also lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali).</p>
<p>To make a request, email <strong>giovanniesposito99.ge@gmail.com</strong>.</p>
<h2 style={sectionTitle}>10. Changes to this notice</h2>
<p>This notice may be updated from time to time. Please review it periodically.</p>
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

