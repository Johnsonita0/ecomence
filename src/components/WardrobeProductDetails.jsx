import React from "react";
import { Plus } from "lucide-react";
import { formatCurrency } from "../formatCurrency.js";

function WardrobeProductDetails({ product, onAdd }) {
  if (!product) return null;

  return (
    <article className="wardrobe-detail-panel" key={product.id}>
      <div className="wardrobe-detail-copy">
        <span className="eyebrow">SELECTED PIECE · {product.category.toUpperCase()}</span>
        {product.badge && <span className="wardrobe-detail-badge">{product.badge}</span>}
        <h3>{product.name}</h3>
        <div className="wardrobe-detail-meta">
          <span>Color</span><strong>{product.color}</strong>
        </div>
        <strong className="wardrobe-detail-price">{formatCurrency(product.price)}</strong>
        <button className="wardrobe-add-button" type="button" onClick={(event) => onAdd(product, event.currentTarget)}>
          Add to cart <Plus size={16} />
        </button>
      </div>
      <div className="wardrobe-detail-image">
        <img src={product.image} alt={product.name} />
      </div>
    </article>
  );
}

export default WardrobeProductDetails;
