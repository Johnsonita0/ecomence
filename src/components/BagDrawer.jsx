import React from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, X } from "lucide-react";

const money = (amount) => `$${Number(amount).toFixed(2)}`;

function BagDrawer({ isOpen, items, subtotal, onClose, onChangeQuantity, onRemove, onCheckout }) {
  if (!isOpen) return null;

  const bagCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="bag-drawer" aria-label="Shopping bag">
        <div className="drawer-heading">
          <div><span className="eyebrow">YOUR GOOD THINGS</span><h2>Your bag <span>({bagCount})</span></h2></div>
          <button type="button" onClick={onClose} aria-label="Close bag"><X size={21} /></button>
        </div>
        {items.length === 0 ? (
          <div className="empty-bag">
            <ShoppingBag size={30} strokeWidth={1.3} />
            <h3>Your bag's taking a little break.</h3>
            <p>There's something lovely waiting on the rail.</p>
            <button className="primary-link" type="button" onClick={onClose}>Back to the good stuff <ArrowRight size={15} /></button>
          </div>
        ) : (
          <>
            <div className="bag-items">
              {items.map((item) => (
                <div className="bag-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="bag-item-info">
                    <h3>{item.name}</h3><span>{item.color}</span><strong>{money(item.price)}</strong>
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
              <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
              <p>Shipping and any applicable taxes are calculated at checkout.</p>
              <button className="checkout-button" type="button" onClick={onCheckout}>Continue to checkout <ArrowRight size={16} /></button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default BagDrawer;
