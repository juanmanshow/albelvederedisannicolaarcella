import Link from 'next/link';
import { MapPinned } from 'lucide-react';

export default function EnglishFooter() {
  return (
    <footer className="footer">
      <div className="footerTop">
        <div className="footerBrand">
          <img loading="lazy" decoding="async" src="/images/icon.png" alt="Al Belvedere logo" className="footerLogo" />
          <h3 className="footerBrandTitle">Al Belvedere di San Nicola Arcella</h3>
          <span className="footerTagline">Boutique apartments in Calabria</span>
        </div>
        <div className="footerColumn">
          <h4>Information</h4>
          <p>Corso Umberto I, 12
            <br />87020 San Nicola Arcella
            <br />Calabria, Italy
            <br /><br />
            CIN: IT078125C2BWUTQN8J | IT078125C2G777HO93
            <br />CIR: 078125-AAT-00088 | 078125-AAT-00087
          </p>
        </div>
        <div className="footerColumn">
          <h4>Contact</h4>
          <a href="tel:+393485721282">+39 348 572 1282</a>
          <a href="mailto:giovanniesposito99.ge@gmail.com">giovanniesposito99.ge@gmail.com</a>
          <a href="https://maps.app.goo.gl/zpQdoTt6tzh8jyaK7"
            target="_blank" rel="noopener noreferrer" className="placeButton">
            <MapPinned size={18} /> View on Google Maps
          </a>
        </div>
      </div>
      <div className="footerBottom">
        <span>© 2026 Al Belvedere di San Nicola Arcella · All rights reserved</span>
        <div className="footerBottomLinks">
          <Link href="/en/privacy-policy">Privacy Policy</Link>
          <span>·</span>
          <Link href="/en/cookie-policy">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
