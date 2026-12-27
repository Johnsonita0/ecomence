import React from "react";
import { Home, Menu, ShoppingCart, Store } from "lucide-react";

function MobileBottomNav({ cartOpen, onToggleCart, onOpenMore }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      <a className="mobile-nav-item" href="#home">
        <Home size={19} />
        <span>Home</span>
      </a>
      <a className="mobile-nav-item" href="#collection">
        <Store size={19} />
        <span>Shop</span>
      </a>
      <button className="mobile-nav-item" type="button" onClick={onToggleCart} aria-label="Toggle cart" aria-expanded={cartOpen}>
        <ShoppingCart size={19} />
        <span>Cart</span>
      </button>
      <button className="mobile-nav-item" type="button" onClick={onOpenMore} aria-label="Open more menu">
        <Menu size={19} />
        <span>More</span>
      </button>
    </nav>
  );
}

export default MobileBottomNav;
