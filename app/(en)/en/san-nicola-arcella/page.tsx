'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MapPin, Waves, Mountain, Utensils, Sun, Camera } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import EnglishFooter from '@/components/EnglishFooter';

export default function SanNicolaArcellaEnglishPage() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [mobileApartmentsOpen,setMobileApartmentsOpen]=useState(false);
  const [scrolled,setScrolled]=useState(true);
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>60);
    onScroll();window.addEventListener('scroll',onScroll);
    return ()=>window.removeEventListener('scroll',onScroll);
  },[]);
  useEffect(()=>{
    document.body.style.overflow=menuOpen?'hidden':'';
    return ()=>{document.body.style.overflow='';};
  },[]);
  return (
    <main>
      <header className={'nav scrolled '+(menuOpen?'menuIsOpen':'')}>
        <Link href="/en" className="brand">
          <img src="/images/logo-dark.png" alt="Al Belvedere logo" className="brandLogo"/>
          <div className="brandText"><span className="brandTitle">Al Belvedere di San Nicola Arcella</span></div>
        </Link>
        <nav>
          <Link href="/en">Home</Link>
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
          <LanguageSwitcher page="/san-nicola-arcella" language="en"/>
        </nav>
        <button className="menuToggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu"><span/><span/></button>
      </header>
      <div className={'mobileMenu '+(menuOpen?'open':'')}>
        <Link href="/en" onClick={()=>setMenuOpen(false)}>Home</Link>
        <Link href="/en#contact" onClick={()=>setMenuOpen(false)}>Book directly</Link>
        <div className="mobileApartmentsMenu">
          <button className="mobileApartmentsTrigger" onClick={()=>setMobileApartmentsOpen(!mobileApartmentsOpen)}>Apartments</button>
          <div className={'mobileApartmentsLinks '+(mobileApartmentsOpen?'open':'')}>
            <Link href="/en/appartamento-superior-con-balcone" onClick={()=>setMenuOpen(false)}>Superior with Balcony</Link>
            <Link href="/en/appartamento-superior" onClick={()=>setMenuOpen(false)}>Superior</Link>
          </div>
        </div>
        <Link href="/en/san-nicola-arcella" onClick={()=>setMenuOpen(false)}>San Nicola Arcella</Link>
        <Link href="/en#contact" onClick={()=>setMenuOpen(false)}>Contact</Link>
        <Link href="/en#faq" onClick={()=>setMenuOpen(false)}>FAQ</Link>
        <LanguageSwitcher page="/san-nicola-arcella" language="en"/>
      </div>

      <section className="placePageHero">
        <div className="placePageHeroImage"
          style={{backgroundImage:"linear-gradient(rgba(23,55,70,0.38), rgba(23,55,70,0.38)), url('/images/san-nicola.jpg')"}}/>
        <div className="placePageHeroContent">
          <p className="sectionLabel">Riviera dei Cedri</p>
          <h1>San Nicola Arcella</h1>
          <p>Discover one of Calabria&apos;s most enchanting seaside villages, where dramatic cliffs, clear waters and spectacular sunsets meet the Gulf of Policastro.</p>
          <div className="heroActions">
            <Link href="/en#apartments" className="btn primary">Explore our apartments</Link>
            <Link href="/en#contact" className="btn secondary">Enquire about availability</Link>
          </div>
        </div>
      </section>

      <section className="placeIntro">
        <p className="sectionLabel">Discover Calabria</p>
        <h2>Sea, cliffs and unforgettable views.</h2>
        <p>San Nicola Arcella is one of the highlights of the Riviera dei Cedri, known for its panoramic old town, the Belvedere, the famous Arcomagno rock arch and beaches nestled between cliffs.</p>
        <p>Between Praia a Mare and Scalea, the village is an ideal base for beach days, coastal walks, boat trips, sunsets and the relaxed rhythm of southern Italy.</p>
      </section>
      <section className="placeHighlights">
        <div className="highlightCard">
          <Waves size={28}/><h3>Arcomagno</h3>
          <p>A striking natural rock arch framing a sheltered cove, reachable from the sea or by a coastal path when access is permitted.</p>
        </div>
        <div className="highlightCard">
          <Mountain size={28}/><h3>The Belvedere</h3>
          <p>A wonderful panoramic viewpoint overlooking the Tyrrhenian Sea and Dino Island.</p>
        </div>
        <div className="highlightCard">
          <Sun size={28}/><h3>Beaches and sea</h3>
          <p>Clear water, rocky coves, scenic coastal stretches and beautiful evening light along the Riviera dei Cedri.</p>
        </div>
      </section>

      <section className="placeEditorialSection">
        <div className="placeTextBlock">
          <p className="sectionLabel">Things to see</p>
          <h2>San Nicola Arcella&apos;s old town</h2>
          <p>Winding alleys, small squares and glimpses of the sea give the historic centre its distinctly Mediterranean atmosphere.</p>
          <p>Take a leisurely walk to discover local restaurants, cafés, terraces and viewpoints across the Gulf of Policastro.</p>
        </div>
        <div className="placeSideImage" style={{backgroundImage:"url('/images/centro storico.jpg')"}}/>
      </section>
      <section className="placeEditorialSection reverse">
        <div className="placeSideImage" style={{backgroundImage:"url('/images/arcomagno1.jpg')"}}/>
        <div className="placeTextBlock">
          <p className="sectionLabel">Nature</p>
          <h2>The Arcomagno</h2>
          <p>One of Calabria&apos;s most memorable coastal landmarks, the Arcomagno is a small natural bay beneath a monumental stone arch.</p>
          <p>Its turquoise water, sheltered beach and the evening light make it an unforgettable sight on the Riviera dei Cedri. Always check local access conditions before visiting.</p>
        </div>
      </section>
      <section className="placeInfo">
        <p className="sectionLabel">Useful tips</p>
        <h2>Plan your stay</h2>
        <div className="infoGrid">
          <div>
            <MapPin size={22}/><h3>Location</h3>
            <p>San Nicola Arcella is on Calabria&apos;s Tyrrhenian coast, between Praia a Mare and Scalea.</p>
          </div>
          <div>
            <Camera size={22}/><h3>When to visit</h3>
            <p>May to September is popular for the sea. June and September are often less crowded than peak summer.</p>
          </div>
          <div>
            <Utensils size={22}/><h3>Local flavours</h3>
            <p>Enjoy fresh fish, Mediterranean dishes, Calabrian citron and traditional regional produce.</p>
          </div>
        </div>
      </section>
      <section className="placeFaq">
        <p className="sectionLabel">FAQ</p>
        <h2>Frequently asked questions about San Nicola Arcella</h2>
        <details>
          <summary>How do I get to Arcomagno?</summary>
          <p>Depending on local conditions, you can reach the Arcomagno area by a coastal path or by boat. Check current access rules before setting out.</p>
        </details>
        <details>
          <summary>Is San Nicola Arcella suitable for families?</summary>
          <p>Yes. The village and surrounding beaches appeal to couples and families looking for a relaxing seaside holiday.</p>
        </details>
        <details>
          <summary>How far are Praia a Mare and Scalea?</summary>
          <p>Both towns are a short drive from San Nicola Arcella, making the village a convenient base for exploring the Riviera dei Cedri.</p>
        </details>
      </section>
      <section className="placeCta">
        <p className="sectionLabel">Stay in San Nicola Arcella</p>
        <h2>Experience the Riviera dei Cedri</h2>
        <p>Explore Al Belvedere&apos;s two holiday apartments and enjoy a getaway of beaches, picturesque streets and panoramic views.</p>
        <div className="heroActions">
          <Link href="/en#apartments" className="btn primary">Explore our apartments</Link>
          <Link href="/en#contact" className="btn secondary">Enquire about availability</Link>
        </div>
      </section>
      <EnglishFooter/>
      <div className={'mobileStickyCta '+(scrolled?'visible':'')}>
        <a href="tel:+393485721282">Call</a>
        <a href={'https://wa.me/393485721282?text='+encodeURIComponent('Hello! I would like to enquire about staying at Al Belvedere.')}
          target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
      <button className={'backToTop '+(scrolled?'visible':'')}
        onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top">↑</button>
    </main>
  );
}
