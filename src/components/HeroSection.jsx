import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDIT — NO. 04</div>
        <h1>Good clothes.<br /><em>Good feeling.</em></h1>
        <p>Pieces you reach for on repeat. Easy to wear, lovely to live in, and chosen with you in mind.</p>
        <a className="primary-link" href="#collection">Meet your new favorites <ArrowRight size={16} /></a>
        <div className="hero-footnote"><span>01 / 04</span><span className="footnote-line" /><span>New season, softer edges</span></div>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85" alt="Friends enjoying a sunny afternoon in their favorite outfits" />
        <div className="hero-image-label"><span>THE SOFT<br />STRUCTURE EDIT</span><span>01 — 04</span></div>
        <div className="round-stamp"><span>wear it<br />your way</span><ArrowDown size={16} /></div>
      </div>
    </section>
  );
}

export default HeroSection;
