import React from "react";
import { X } from "lucide-react";

function MobileMoreMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="mobile-more-page" role="dialog" aria-modal="true" aria-label="More menu">
      <header className="mobile-more-header">
        <a className="wordmark" href="#home" onClick={onClose}>Johnon Ime <span>clothyLine</span></a>
        <button type="button" onClick={onClose} aria-label="Close more menu"><X size={21} /></button>
      </header>
      <div className="mobile-more-content">
        <span className="eyebrow">TAKE A LOOK AROUND</span>
        <h2>More good things</h2>
        <nav className="mobile-more-links" aria-label="More pages">
          <a href="#collection" onClick={onClose}>Shop the collection</a>
          <a href="#story" onClick={onClose}>Our story</a>
        </nav>
        <div className="mobile-more-note">
          <span className="eyebrow">A LITTLE PERK</span>
          <p>Free shipping on orders over ₦100.</p>
        </div>
      </div>
    </div>
  );
}

export default MobileMoreMenu;
