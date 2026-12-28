import React, { useEffect } from "react";
import { Minus, Plus, ShoppingCart, X } from "lucide-react";
import { formatCurrency } from "../formatCurrency.js";

function CartDrawer({ isOpen, items, subtotal, onClose, onClear, onChangeQuantity, onRemove, onCheckout }) {
  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };
    const previousRootOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    return () => {
      document.documentElement.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyStyles.overflow;
      document.body.style.position = previousBodyStyles.position;
      document.body.style.top = previousBodyStyles.top;
      document.body.style.width = previousBodyStyles.width;
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="cart-drawer" aria-label="Shopping cart">
        <div className="drawer-heading">
          <div><span className="eyebrow">YOUR GOOD THINGS</span><h2>Your cart</h2></div>
          <div className="drawer-heading-actions">
            {items.length > 0 && <button className="clear-cart-button" type="button" onClick={onClear}>Clear all</button>}
            <button type="button" onClick={onClose} aria-label="Close cart"><X size={21} /></button>
          </div>
        </div>
        {items.length === 0 ? (
          <div className="empty-cart">
            <ShoppingCart size={30} strokeWidth={1.3} />
            <h3>Your cart's taking a little break.</h3>
            <p>There's something lovely waiting on the rail.</p>
            <button className="primary-link" type="button" onClick={onClose}>Return to shop</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3><span>{item.color}</span><strong>{formatCurrency(item.price)}</strong>
                    <div className="quantity-control">
                      <button type="button" onClick={() => onChangeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}><Minus size={13} /></button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => onChangeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}><Plus size={13} /></button>
                    </div>
                  </div>
                  <button className="remove-item" type="button" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}><X size={16} /></button>
                </div>
              ))}
            </div>
            <div className="drawer-summary">
              <div><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
              <p>Shipping and any applicable taxes are calculated at checkout.</p>
              <button className="checkout-button" type="button" onClick={onCheckout}>Continue to checkout</button>
              <button className="return-to-shop-button" type="button" onClick={onClose}>Return to shop</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
