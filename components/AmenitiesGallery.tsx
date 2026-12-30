'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Language = 'it' | 'en';

const photos = [
  { src: '/images/kitchen1.jpg', it: 'Cucina attrezzata', en: 'Equipped kitchen' },
  { src: '/images/bedroom1.jpg', it: 'Camera da letto', en: 'Bedroom' },
  { src: '/images/bathroom1.jpg', it: 'Bagno privato', en: 'Private bathroom' },
  { src: '/images/balcony1.jpg', it: 'Balcone', en: 'Balcony' },
  { src: '/images/external_view.jpg', it: 'Esterno del residence', en: 'Residence exterior' },
  { src: '/images/detail1.jpg', it: 'Dettagli degli interni', en: 'Interior details' },
  { src: '/images/sofa1.jpg', it: 'Zona soggiorno', en: 'Living room' },
  { src: '/images/kitchen2.jpg', it: 'Seconda cucina attrezzata', en: 'Second equipped kitchen' },
  { src: '/images/bathroom2.jpg', it: 'Secondo bagno', en: 'Second bathroom' },
  { src: '/images/detail2.jpg', it: 'Dettagli dell’appartamento', en: 'Apartment details' },
  { src: '/images/bedroom2.jpg', it: 'Seconda camera da letto', en: 'Second bedroom' },
  { src: '/images/sofa2.jpg', it: 'Zona relax', en: 'Sofa and lounge area' },
];

export default function AmenitiesGallery({ language }: { language: Language }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: true });

  const updateControls = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanScroll({
      left: track.scrollLeft > 2,
      right: track.scrollLeft + track.clientWidth < track.scrollWidth - 2,
    });
  };

  useEffect(() => {
    updateControls();
    window.addEventListener('resize', updateControls);
    return () => window.removeEventListener('resize', updateControls);
  }, []);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="amenityGallery">
      <div className="amenityGalleryToolbar">
        <span>{language === 'it' ? 'Gli appartamenti, in foto' : 'A look inside the apartments'}</span>
        <div className="amenityGalleryControls">
          <button type="button" onClick={() => move(-1)} disabled={!canScroll.left}
            aria-label={language === 'it' ? 'Fotografie precedenti' : 'Previous photos'}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} disabled={!canScroll.right}
            aria-label={language === 'it' ? 'Fotografie successive' : 'Next photos'}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div ref={trackRef} onScroll={updateControls} className="amenityStrip amenitySliderTrack"
        role="region" aria-roledescription="carousel"
        aria-label={language === 'it' ? 'Galleria fotografica degli appartamenti' : 'Apartment photo gallery'}
        tabIndex={0}>
        {photos.map((photo) => (
          <img key={photo.src} loading="lazy" decoding="async" src={photo.src}
            alt={photo[language]} />
        ))}
      </div>
    </div>
  );
}
