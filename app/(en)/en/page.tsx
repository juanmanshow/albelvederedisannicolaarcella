'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  MapPin, Car, Snowflake, CookingPot, Bath, Sofa, Sheet,
  Smartphone, MapPinned, Wifi, WashingMachine,
} from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import EnglishFooter from '@/components/EnglishFooter';

const apartments = [
  {
    name: 'Superior Apartment with Balcony',
    text: 'A bright Mediterranean-style apartment with its own balcony and an included private parking space.',
    features: ['Bedroom', 'Sofa bed', 'Equipped kitchen', 'Private bathroom', 'Private parking included', 'Air conditioning', 'Balcony'],
    href: '/en/appartamento-superior-con-balcone',
  },
  {
    name: 'Superior Apartment',
    text: 'A welcoming, recently refurbished apartment in the heart of San Nicola Arcella.',
    features: ['Bedroom', 'Sofa bed', 'Equipped kitchen', 'Private bathroom', 'Paid public parking nearby', 'Air conditioning'],
    href: '/en/appartamento-superior',
  },
];
const placeImages = [
  '/images/san-nicola.jpg',
  '/images/san-nicola2.jpg',
  '/images/Arco di Enea.jpg',
  '/images/centro storico.jpg',
  '/images/golfo.jpg',
  '/images/Qcece.jpg',
  '/images/scalette arcomagno.jpg',
  '/images/Torre Crawford.jpg',
];

export default function EnglishHome() {
  const [scrolled,setScrolled] = useState(false);
  const [placeImageIndex,setPlaceImageIndex] = useState(0);
  const [placeGalleryVisible,setPlaceGalleryVisible] = useState(false);
  const [loadedPlaceImages,setLoadedPlaceImages] = useState<number[]>([]);
  const [menuOpen,setMenuOpen] = useState(false);
  const [mobileApartmentsOpen,setMobileApartmentsOpen] = useState(false);
  const whatsapp = 'https://wa.me/393485721282?text=' + encodeURIComponent(
    'Hello! I would like to enquire about availability at Al Belvedere di San Nicola Arcella.'
  );

  useEffect(() => {
    const onScroll=()=>setScrolled(window.scrollY>60);
    onScroll();
    window.addEventListener('scroll',onScroll);
    return ()=>window.removeEventListener('scroll',onScroll);
  },[]);
  useEffect(() => {
    const el=document.getElementById('place');
    if (!el || !('IntersectionObserver' in window)) {
      setPlaceGalleryVisible(true);
      return;
    }
    const observer=new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting) {setPlaceGalleryVisible(true);observer.disconnect();}
    },{rootMargin:'600px 0px'});
    observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  useEffect(() => {
    if (!placeGalleryVisible) return;
    setLoadedPlaceImages(current=>current.includes(placeImageIndex)?current:[...current,placeImageIndex]);
    const prefetch=window.setTimeout(()=>{
      const next=(placeImageIndex+1)%placeImages.length;
      setLoadedPlaceImages(current=>current.includes(next)?current:[...current,next]);
    },1800);
    const interval=window.setTimeout(()=>setPlaceImageIndex(current=>(current+1)%placeImages.length),7000);
    return ()=>{window.clearTimeout(prefetch);window.clearTimeout(interval);};
  },[placeImageIndex,placeGalleryVisible]);
  useEffect(() => {
    document.body.style.overflow=menuOpen?'hidden':'';
    return ()=>{document.body.style.overflow='';};
  },[menuOpen]);

  const structuredData={
    '@context':'https://schema.org',
    '@type':'LodgingBusiness',
    name:'Al Belvedere di San Nicola Arcella',
    description:'Holiday apartments in San Nicola Arcella, Calabria, near Arcomagno and the Riviera dei Cedri.',
    url:'https://albelvederedisannicolaarcella.com/en',
    image:['https://albelvederedisannicolaarcella.com/images/hero.jpg'],
    telephone:'+393485721282',
    address:{'@type':'PostalAddress',streetAddress:'Corso Umberto I, 12',addressLocality:'San Nicola Arcella',addressRegion:'Calabria',postalCode:'87020',addressCountry:'IT'},
    areaServed:{'@type':'Place',name:'Riviera dei Cedri'},
    sameAs:['https://maps.app.goo.gl/zpQdoTt6tzh8jyaK7','https://www.booking.com/hotel/it/al-belvedere-di-san-nicola-arcella.it.html'],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}} />
      <main>
        <header className={'nav '+(scrolled?'scrolled':'')+' '+(menuOpen?'menuIsOpen':'')}>
          <div className="brand">
            <img src={scrolled?'/images/logo-dark.png':'/images/logo-white.png'} alt="Al Belvedere di San Nicola Arcella logo" className="brandLogo"/>
            <div className="brandText"><span className="brandTitle">Al Belvedere di San Nicola Arcella</span></div>
          </div>
          <nav>
            <Link href="/en#contact">Book directly</Link>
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
            <LanguageSwitcher page="" language="en" />
          </nav>
          <button className="menuToggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu"><span/><span/></button>
        </header>
        <div className={'mobileMenu '+(menuOpen?'open':'')}>
          <a href="#contact" onClick={()=>setMenuOpen(false)}>Book directly</a>
          <div className="mobileApartmentsMenu">
            <button className="mobileApartmentsTrigger" onClick={()=>setMobileApartmentsOpen(!mobileApartmentsOpen)}>Apartments</button>
            <div className={'mobileApartmentsLinks '+(mobileApartmentsOpen?'open':'')}>
              <Link href="/en/appartamento-superior-con-balcone" onClick={()=>setMenuOpen(false)}>Superior with Balcony</Link>
              <Link href="/en/appartamento-superior" onClick={()=>setMenuOpen(false)}>Superior</Link>
            </div>
          </div>
          <Link href="/en/san-nicola-arcella" onClick={()=>setMenuOpen(false)}>San Nicola Arcella</Link>
          <a href="#reviews" onClick={()=>setMenuOpen(false)}>Reviews</a>
          <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>
          <a href="#faq" onClick={()=>setMenuOpen(false)}>FAQ</a>
          <LanguageSwitcher page="" language="en"/>
        </div>

        <section className="hero">
          <div className="heroOverlay"/>
          <div className="heroContent">
            <p className="eyebrow">San Nicola Arcella · Riviera dei Cedri</p>
            <h1>Al Belvedere di San Nicola Arcella</h1>
            <p className="subtitle">Bright, welcoming Mediterranean holiday apartments for enjoying Calabria&apos;s beautiful coast, peaceful atmosphere and unforgettable views.</p>
            <div className="heroActions">
              <a href="#apartments" className="btn primary">Explore the apartments</a>
              <a href="#contact" className="btn secondary">Enquire about availability</a>
            </div>
            <p className="directBookingNote">Contact us directly for personal assistance and a tailored quote.</p>
          </div>
        </section>

        <section className="intro">
          <p className="sectionLabel">Boutique apartments</p>
          <h2>Your holiday home by the sea, made for slowing down.</h2>
          <p>At Al Belvedere, natural light and Mediterranean details meet a central location just a short walk from San Nicola Arcella&apos;s charming old town.</p>
        </section>

        <section id="apartments" className="apartments">
          <div className="sectionHead"><p className="sectionLabel">Stay with us</p><h2>Our apartments</h2></div>
          <div className="apartmentGrid">
            {apartments.map((apt,index)=>(
              <article className="apartmentCard" key={apt.name}>
                <div className="apartmentImage" style={{backgroundImage:"url('/images/apartment-"+(index+1)+".jpg')"}}/>
                <div className="apartmentContent">
                  <p className="apartmentEyebrow">Boutique Apartment {index+1}</p>
                  <h3>{apt.name}</h3>
                  <p className="apartmentText">{apt.text}</p>
                  <div className="featureList">{apt.features.map(f=><span key={f}>{f}</span>)}</div>
                  <div className="apartmentActions">
                    <Link href={apt.href} className="discoverLink">Explore apartment</Link>
                    <a href="#contact" className="miniButton">Availability</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience">
          <div><p className="sectionLabel">The experience</p><h2>Beaches, coastal villages, sunsets and slower days.</h2></div>
          <p>From Arcomagno and Dino Island to the beaches of the Riviera dei Cedri and the old town&apos;s narrow lanes, every day brings a new experience.</p>
        </section>

        <section id="place" className="place">
          <div className="placeImage">
            {placeImages.map((image,index)=>(
              <div key={image} className={'placeImageSlide '+(index===placeImageIndex?'active':'')} style={{
                backgroundImage:loadedPlaceImages.includes(index)?'linear-gradient(rgba(111, 158, 181, 0.2), rgba(111, 158, 181, 0.2)), url("'+image+'")':'none',
              }}/>
            ))}
          </div>
          <div className="placeText">
            <p className="sectionLabel">Discover</p>
            <h2>San Nicola Arcella</h2>
            <p>One of Calabria&apos;s most picturesque coastal villages, with dramatic cliffs, sweeping Tyrrhenian Sea views and easy access to Arcomagno, Praia a Mare and Scalea.</p>
            <Link href="/en/san-nicola-arcella" className="placeButton">Discover the local area</Link>
          </div>
        </section>

        <section className="amenities">
          <p className="sectionLabel">Comfort</p><h2>Everyday essentials, thoughtfully provided.</h2>
          <div className="amenityGrid">
            <span><MapPin size={20}/> Central location</span>
            <span><Car size={20}/> Parking varies by apartment</span>
            <span><Snowflake size={20}/> Air conditioning</span>
            <span><CookingPot size={20}/> Equipped kitchen</span>
            <span><Wifi size={20}/> Wi-Fi</span>
            <span><WashingMachine size={20}/> Washing machine</span>
            <span><Bath size={20}/> Private bathroom</span>
            <span><Sofa size={20}/> Sofa bed</span>
            <span><Sheet size={20}/> Bed linen included</span>
            <span><Smartphone size={20}/> Remote check-in</span>
          </div>
          <div className="amenityStrip">
            <img loading="lazy" decoding="async" src="/images/kitchen1.jpg" alt="Mediterranean kitchen"/>
            <img loading="lazy" decoding="async" src="/images/bathroom1.jpg" alt="Private bathroom"/>
            <img loading="lazy" decoding="async" src="/images/detail1.jpg" alt="Apartment details"/>
            <img loading="lazy" decoding="async" src="/images/balcony1.jpg" alt="Private balcony"/>
            <img loading="lazy" decoding="async" src="/images/bedroom1.jpg" alt="Comfortable bedroom"/>
            <img loading="lazy" decoding="async" src="/images/sofa1.jpg" alt="Living room"/>
            <img loading="lazy" decoding="async" src="/images/kitchen2.jpg" alt="Equipped kitchen"/>
            <img loading="lazy" decoding="async" src="/images/bathroom2.jpg" alt="Bathroom"/>
            <img loading="lazy" decoding="async" src="/images/detail2.jpg" alt="Apartment interior details"/>
            <img loading="lazy" decoding="async" src="/images/external_view.jpg" alt="Exterior of the residence"/>
            <img loading="lazy" decoding="async" src="/images/bedroom2.jpg" alt="Light-filled bedroom"/>
            <img loading="lazy" decoding="async" src="/images/sofa2.jpg" alt="Sofa and relaxation area"/>
          </div>
          <div className="galleryCta"><a href="#apartments" className="placeButton">View apartments</a></div>
          <p className="galleryDirectNote">Contact us directly for assistance and a tailored quote.</p>
        </section>

        <section id="faq" className="faq">
          <p className="sectionLabel">FAQ</p><h2>Useful information</h2>
          <details>
            <summary>Where are the apartments located?</summary>
            <p>Both apartments are in a quiet residential complex near the old town of San Nicola Arcella and the panoramic Belvedere overlooking the Gulf of Policastro.
              Restaurants, cafés and the village centre are within walking distance. The apartments are on the first and top floor of the residence.</p>
          </details>
          <details>
            <summary>Is parking available?</summary>
            <p>The Superior Apartment with Balcony includes private parking space No. 39 inside the residence.
              The Superior Apartment without balcony does not include private parking. Paid public parking spaces marked with blue lines are available nearby, subject to availability.
              <br/><br/>Both apartments can be accessed through the restricted-traffic zone (ZTL). Send us your vehicle registration number before arrival and we will register it for access.</p>
          </details>
          <details>
            <summary>Is there a shuttle service to the beach?</summary>
            <p>A municipal shuttle service operates during the summer season and connects the village with local beaches. Routes and timetables are subject to change.</p>
            <a href="https://www.autoservizipreite.it/orari/aut_preite_36.pdf" target="_blank" rel="noopener noreferrer">
              <strong>Check the shuttle timetable (external PDF)</strong>
            </a>
          </details>
          <details>
            <summary>What is provided in the apartments?</summary>
            <p>Both apartments have equipped kitchens with dishes, glasses, cutlery, pots and pans. Bed linen and fresh towels are provided for guests, along with basic kitchen essentials.</p>
          </details>
          <details>
            <summary>How can I make a booking enquiry?</summary>
            <p>Contact us directly by WhatsApp, phone or email with your dates, number of guests and preferred apartment. We will reply with availability and a tailored quote.</p>
          </details>
          <details>
            <summary>Are pets allowed?</summary>
            <p>Unfortunately, pets are not currently permitted in the apartments. Thank you for understanding.</p>
          </details>
          <details>
            <summary>Is breakfast included?</summary>
            <p>Breakfast is not included. Both apartments have equipped kitchens and a moka pot, and you will find cafés and bakeries nearby in the centre of San Nicola Arcella.</p>
          </details>
        </section>

        <section id="contact" className="contact">
          <p className="sectionLabel">Book your stay</p>
          <h2>Enquire about availability</h2>
          <p>Tell us your preferred dates, number of guests and which apartment you are interested in.</p>
          <div className="heroActions">
            <a className="btn phoneBtn" href="tel:+393485721282">+39 348 572 1282</a>
            <a className="btn primary whatsappBtn" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <img src="/images/whatsapp.png" alt="WhatsApp" className="btnSvgIcon"/>WhatsApp
            </a>
            <a className="btn phoneBtn" href="mailto:giovanniesposito99.ge@gmail.com">Email</a>
          </div>
        </section>

        <section id="reviews" className="reviews">
          <p className="sectionLabel">Guest reviews</p>
          <h2>What our guests say</h2>
          <div className="reviewsGrid">
            <article className="reviewCard">
              <div className="reviewStars">★★★★★</div>
              <p>“I was deeply impressed by how spotless and welcoming the apartment was. Recently refurbished, spacious, bright and very comfortable…”</p>
              <span>— Lilia, Germany (translated)</span>
            </article>
            <article className="reviewCard">
              <div className="reviewStars">★★★★★</div>
              <p>“A wonderful place, everything was perfect. Impeccably clean, breathtaking views and a host who was always happy to communicate…”</p>
              <span>— Irma, Italy (translated)</span>
            </article>
            <article className="reviewCard">
              <div className="reviewStars">★★★★★</div>
              <p>“Excellent location, a beautifully maintained, spotless apartment with every comfort. A very kind and helpful host. We will definitely come back!”</p>
              <span>— Patrizia, Italy (translated)</span>
            </article>
            <article className="reviewCard">
              <div className="reviewStars">★★★★★</div>
              <p>“A great stay! The apartment was extremely clean, comfortable and well equipped. The location was excellent too. Highly recommended!”</p>
              <span>— Natalia, Poland (translated)</span>
            </article>
            <article className="reviewCard">
              <div className="reviewStars">★★★★</div>
              <p>“A clean and lovely apartment. A few extra household items would help, but the location was beautiful. We recommend it.”</p>
              <span>— Birgit, Germany (translated)</span>
            </article>
          </div>
          <div className="reviewsActions">
            <a href="https://maps.app.goo.gl/zpQdoTt6tzh8jyaK7" target="_blank" rel="noopener noreferrer" className="placeButton">Read reviews on Google</a>
            <a href="https://www.booking.com/hotel/it/al-belvedere-di-san-nicola-arcella.it.html" target="_blank" rel="noopener noreferrer" className="btn secondary">Booking.com</a>
          </div>
        </section>

        <EnglishFooter/>
        <div className={'mobileStickyCta '+(scrolled?'visible':'')}>
          <a href="tel:+393485721282">Call</a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <button className={'backToTop '+(scrolled?'visible':'')} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top">↑</button>
      </main>
    </>
  );
}
