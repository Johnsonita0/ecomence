import React from "react";
import { ShoppingCart } from "lucide-react";

function StoreHeader({ cartOpen, onToggleCart }) {
  return (
    <>
      <div className="announcement">
        <span>Thoughtful everyday style</span>
        <span className="announcement-detail">Free shipping on orders over ₦100</span>
        <span className="announcement-right">Made for your kind of everyday</span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Johnon Ime clothyLine home">Johnon Ime <span>clothyLine</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="nav-active" href="#collection">Shop all</a>
          <a href="#collection">New in</a>
          <a href="#story">Our story</a>
        </nav>
        <div className="header-actions">
          <a className="account-link" href="#story">A little about us</a>
          <button className="cart-button" data-cart-target type="button" onClick={onToggleCart} aria-label="Toggle cart" aria-expanded={cartOpen}>
            <ShoppingCart size={18} strokeWidth={1.7} />
            <span>Cart</span>
          </button>
        </div>
      </header>
    </>
  );
}

export default StoreHeader;
