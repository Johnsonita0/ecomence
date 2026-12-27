import React from "react";
import { Heart, Plus } from "lucide-react";

const money = (amount) => `$${Number(amount).toFixed(2)}`;

function ProductCard({ product, variant = "grid", active = false, onAdd }) {
  const isRail = variant === "rail";

  return (
    <article className={isRail ? `rail-card ${active ? "rail-card-active" : ""}` : "grid-card"}>
      <div className={isRail ? "product-photo" : "grid-photo"}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="favorite-button" type="button" aria-label={`Save ${product.name}`}><Heart size={17} /></button>
        <button className={isRail ? "quick-add" : "grid-add"} type="button" onClick={() => onAdd(product)}>
          Add to bag <Plus size={15} />
        </button>
      </div>
      <div className="product-details">
        <div><h3>{product.name}</h3><span>{product.color}</span></div>
        <strong>{money(product.price)}</strong>
      </div>
    </article>
  );
}

export default ProductCard;
