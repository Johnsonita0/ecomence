import React from "react";
import { ArrowRight, Menu, ShoppingBag } from "lucide-react";

function StoreHeader({ bagCount, onOpenBag }) {
  return (
    <>
      <div className="announcement">
        <span>Thoughtful everyday style</span>
        <span className="announcement-detail">Free shipping on orders over $100</span>
        <span className="announcement-right">Made for your kind of everyday <ArrowRight size={13} /></span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Wearwell home">wearwell<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="nav-active" href="#collection">Shop all</a>
          <a href="#collection">New in</a>
          <a href="#story">Our story</a>
        </nav>
        <div className="header-actions">
          <a className="account-link" href="#story">A little about us</a>
          <button className="bag-button" type="button" onClick={onOpenBag} aria-label={`Open bag, ${bagCount} items`}>
            <ShoppingBag size={18} strokeWidth={1.7} />
            <span>Bag</span><span className="bag-count">{bagCount}</span>
          </button>
          <button className="mobile-menu" type="button" aria-label="Menu"><Menu size={21} /></button>
        </div>
      </header>
    </>
  );
}

export default StoreHeader;
