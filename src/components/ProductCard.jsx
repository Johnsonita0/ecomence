import React from "react";
import { Heart, Plus } from "lucide-react";
import { formatCurrency } from "../formatCurrency.js";

function ProductCard({ product, onAdd }) {
  return (
    <article className="grid-card">
      <div className="grid-photo">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="favorite-button" type="button" aria-label={`Save ${product.name}`}><Heart size={17} /></button>
        <button className="grid-add" type="button" onClick={(event) => onAdd(product, event.currentTarget)}>
          Add to cart <Plus size={15} />
        </button>
      </div>
      <div className="product-details">
        <div><h3>{product.name}</h3><span>{product.color}</span></div>
        <strong>{formatCurrency(product.price)}</strong>
      </div>
    </article>
  );
}

export default ProductCard;
