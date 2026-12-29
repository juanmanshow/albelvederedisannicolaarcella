'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { MapPin, Car, Snowflake, CookingPot, Bath, Sofa, Sheet, Smartphone } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import EnglishFooter from '@/components/EnglishFooter';

const gallery = [
  '/images/apartment-2.jpg',
  '/images/bedroom2.jpg',
  '/images/kitchen2.jpg',
  '/images/bathroom2.jpg',
  '/images/sofa2.jpg',
  '/images/detail2.jpg',
  '/images/mainview2.jpg',
  '/images/bedroom2_2.jpg',
  '/images/bedroomfromoutside2.jpg',
  '/images/opensofa2_2.jpg',
  '/images/soggiorno2.jpg',
  '/images/soggiorno2_2.jpg',
  '/images/cucina2.jpg',
  '/images/cucina2_2.jpg',
  '/images/bathroom2_2.jpg',
  '/images/corridoio2.jpg',
  '/images/corridoio2_2.jpg',
  '/images/pianerottoloshared.jpg',
  '/images/hanger2.jpg',
  '/images/viewfrom2.jpg',
  '/images/external_view.jpg',
  '/images/belvedere.jpg',
  '/images/arcomagno.jpg',
];

export default function EnglishApartmentPage() {
  const [open, setOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileApartmentsOpen, setMobileApartmentsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <main>
      <header className={'nav scrolled ' + (menuOpen ? 'menuIsOpen' : '')}>
        <Link href="/en" className="brand">
          <img src="/images/logo-dark.png" alt="Al Belvedere di San Nicola Arcella logo" className="brandLogo" />
          <div className="brandText"><span className="brandTitle">Al Belvedere di San Nicola Arcella</span></div>
        </Link>
        <nav>
          <Link href="/en">Home</Link>
          <Link href="/en#contact">Enquire</Link>
          <div className="navDropdown">
            <Link href="/en#apartments">Apartments</Link>
            <div className="navDropdownMenu">
              <Link href="/en/appartamento-superior-con-balcone">Superior with Balcony</Link>
              <Link href="/en/appartamento-superior">Superior</Link>
            </div>
          </div>
          <Link href="/en/san-nicola-arcella">San Nicola Arcella</Link>
          <Link href="/en#reviews">Reviews</Link>
          <Link href="/en#contact">Contact</Link>
          <Link href="/en#faq">FAQ</Link>
          <LanguageSwitcher page="/appartamento-superior" language="en" />
        </nav>
        <button className="menuToggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /><span />
        </button>
      </header>

      <div className={'mobileMenu ' + (menuOpen ? 'open' : '')}>
        <Link href="/en" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link href="/en#contact" onClick={() => setMenuOpen(false)}>Enquire</Link>
        <div className="mobileApartmentsMenu">
          <button className="mobileApartmentsTrigger" onClick={() => setMobileApartmentsOpen(!mobileApartmentsOpen)}>Apartments</button>
          <div className={'mobileApartmentsLinks ' + (mobileApartmentsOpen ? 'open' : '')}>
            <Link href="/en/appartamento-superior-con-balcone" onClick={() => setMenuOpen(false)}>Superior with Balcony</Link>
            <Link href="/en/appartamento-superior" onClick={() => setMenuOpen(false)}>Superior</Link>
          </div>
        </div>
        <Link href="/en/san-nicola-arcella" onClick={() => setMenuOpen(false)}>San Nicola Arcella</Link>
        <Link href="/en#contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        <Link href="/en#faq" onClick={() => setMenuOpen(false)}>FAQ</Link>
        <LanguageSwitcher page="/appartamento-superior" language="en" />
      </div>

      <section className="apartmentPageHero">
        <p className="sectionLabel">Holiday apartment</p>
        <h1>Superior Apartment</h1>
        <p>A welcoming, recently refurbished apartment in central San Nicola Arcella, with a bedroom, a sofa bed and a fully equipped kitchen.</p>
        <div className="heroActions">
          <a href={'https://wa.me/393485721282?text=' + encodeURIComponent('Hello! I would like to enquire about availability for the Superior Apartment.')}
            className="btn primary whatsappBtn" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="tel:+393485721282" className="btn phoneBtn">+39 348 572 1282</a>
        </div>
      </section>

      <section className="apartmentEditorialGallery">
        <button className="galleryFeatured" onClick={() => {setPhotoIndex(0);setOpen(true);}} aria-label="Open apartment gallery">
          <img src={gallery[0]} alt="Superior Apartment in San Nicola Arcella" />
        </button>
        <div className="galleryThumbs">
          {gallery.slice(1).map((src,index) => (
            <button key={src} className="galleryThumb" onClick={() => {setPhotoIndex(index + 1);setOpen(true);}}
              aria-label={'Open photograph ' + (index + 2)}>
              <img src={src} loading="lazy" decoding="async" alt="Apartment photograph" />
            </button>
          ))}
        </div>
        <Lightbox open={open} close={() => setOpen(false)} slides={gallery.map(src => ({src}))} index={photoIndex} />
      </section>

      <section className="apartmentPageContent">
        <div>
          <p className="sectionLabel">Apartment details</p>
          <h2>Comfort, convenience and a Mediterranean feel.</h2>
        </div>
        <div className="apartmentPageText">
          <p>Ideal for couples and families, the apartment has a separate bedroom, a sofa bed,
            a fully equipped kitchen, a private bathroom and air conditioning.</p>
          <p>Public blue-line parking spaces (paid) are available nearby, subject to availability. No private parking space is included.</p>
          <p>Access to both apartments is through the restricted-traffic zone (ZTL).
            Please send us your vehicle registration number before arrival;
            we will take care of registering it for access.</p>
          <ul>
            <li><MapPin size={20} /> Central location</li>
            <li><Car size={20} /> Paid public parking (blue lines)</li>
            <li><Snowflake size={20} /> Air conditioning</li>
            <li><CookingPot size={20} /> Equipped kitchen</li>
            <li><Bath size={20} /> Private bathroom</li>
            <li><Sofa size={20} /> Sofa bed</li>
            <li><Sheet size={20} /> Bed linen and towels included</li>
            <li><Smartphone size={20} /> Remote check-in</li>
          </ul>
          <Link href="/en#contact" className="placeButton">Enquire about availability</Link>
        </div>
      </section>

      <EnglishFooter />
      <div className={'mobileStickyCta ' + (scrolled ? 'visible' : '')}>
        <a href="tel:+393485721282">Call</a>
        <a href={'https://wa.me/393485721282?text=' + encodeURIComponent('Hello! I would like to enquire about availability for the Superior Apartment.')}
          target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
      <button className={'backToTop ' + (scrolled ? 'visible' : '')} onClick={() => window.scrollTo({top:0,behavior:'smooth'})}
        aria-label="Back to top">↑</button>
    </main>
  );
}
