import React from "react";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

function StoreHeader({ cartOpen, onToggleCart }) {
  return (
    <>
      <div className="announcement">
        <span>Thoughtful everyday style</span>
        <span className="announcement-detail">Free shipping on orders over ₦100</span>
        <span className="announcement-right">Made for your kind of everyday</span>
      </div>

      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Johnon Ime clothyLine home">Johnon Ime <span>clothyLine</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link className="nav-active" to="/shop">Shop all</Link>
          <Link to="/shop">New in</Link>
          <Link to="/#story">Our story</Link>
        </nav>
        <div className="header-actions">
          <Link className="account-link" to="/#story">A little about us</Link>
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
