import React from "react";
import { Home, Menu, ShoppingBag, Store } from "lucide-react";

function MobileBottomNav({ bagCount, onOpenBag, onOpenMore }) {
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
      <button className="mobile-nav-item" type="button" onClick={onOpenBag} aria-label={`Open bag, ${bagCount} items`}>
        <span className="mobile-nav-icon">
          <ShoppingBag size={19} />
          {bagCount > 0 && <span className="mobile-nav-count">{bagCount}</span>}
        </span>
        <span>Bag</span>
      </button>
      <button className="mobile-nav-item" type="button" onClick={onOpenMore} aria-label="Open more menu">
        <Menu size={19} />
        <span>More</span>
      </button>
    </nav>
  );
}

export default MobileBottomNav;
