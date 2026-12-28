import React from "react";
import { Home, Menu, ShoppingCart, Store } from "lucide-react";
import { Link } from "react-router-dom";

function MobileBottomNav({ cartOpen, onToggleCart, onOpenMore }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      <Link className="mobile-nav-item" to="/">
        <Home size={19} />
        <span>Home</span>
      </Link>
      <Link className="mobile-nav-item" to="/shop">
        <Store size={19} />
        <span>Shop</span>
      </Link>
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
