import React, { useEffect, useState } from "react";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85",
    alt: "Friends enjoying a sunny afternoon in their favorite outfits",
    label: "THE SOFT STRUCTURE EDIT",
  },
  {
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85",
    alt: "A model wearing a relaxed modern outfit",
    label: "MADE FOR MOVING",
  },
  {
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85",
    alt: "A carefully styled collection of everyday clothes",
    label: "THE EVERYDAY EDIT",
  },
  {
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1400&q=85",
    alt: "A woman in a softly layered outfit",
    label: "SOFT LAYERS, EASY DAYS",
  },
  {
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85",
    alt: "A model in a bright, expressive fashion look",
    label: "COLOR YOUR EVERYDAY",
  },
  {
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1400&q=85",
    alt: "A casual outfit styled for the weekend",
    label: "WEEKEND FAVORITES",
  },
  {
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1400&q=85",
    alt: "A timeless look for everyday wear",
    label: "A LITTLE MORE YOU",
  },
];

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = heroSlides[activeSlide];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDIT — NO. 04</div>
        <h1>Good clothes.<br /><em>Good feeling.</em></h1>
        <p>Pieces you reach for on repeat. Easy to wear, lovely to live in, and chosen with you in mind.</p>
        <a className="primary-link" href="#collection">Meet your new favorites</a>
        <div className="hero-footnote">
          <span>{String(activeSlide + 1).padStart(2, "0")} / 07</span>
          <span className="footnote-line" />
          <span>New season, softer edges</span>
        </div>
      </div>
      <div className="hero-visual">
        <img key={slide.image} src={slide.image} alt={slide.alt} />
        <div className="hero-carousel-controls" aria-label="Hero slides">
          <span className="hero-carousel-count">{String(activeSlide + 1).padStart(2, "0")} / 07</span>
          <div className="hero-carousel-dots">
            {heroSlides.map((heroSlide, index) => (
              <button
                className={index === activeSlide ? "hero-carousel-dot active" : "hero-carousel-dot"}
                type="button"
                key={heroSlide.image}
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={index === activeSlide}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </div>
        <div className="hero-image-label">{slide.label}</div>
        <div className="round-stamp"><span>wear it<br />your way</span></div>
      </div>
    </section>
  );
}

export default HeroSection;
