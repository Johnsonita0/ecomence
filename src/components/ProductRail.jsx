import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard.jsx";

function ProductRail({ products, error, onAdd }) {
  const [railIndex, setRailIndex] = useState(0);
  const railRef = useRef(null);

  function moveRail(direction) {
    const rail = railRef.current;
    if (!rail) return;
    const nextIndex = Math.max(0, Math.min(products.length - 1, railIndex + direction));
    setRailIndex(nextIndex);
    const card = rail.children[nextIndex];
    if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  return (
    <section className="rail-section" aria-labelledby="rail-title">
      <div className="section-topline">
        <div><span className="eyebrow">A GOOD PLACE TO START</span><h2 id="rail-title">On the rail <span>right now</span></h2></div>
        <div className="rail-controls">
          <span className="rail-count">{String(Math.min(railIndex + 1, products.length || 1)).padStart(2, "0")} <i>/ {String(products.length).padStart(2, "0")}</i></span>
          <button type="button" onClick={() => moveRail(-1)} aria-label="Previous products"><ArrowLeft size={17} /></button>
          <button type="button" onClick={() => moveRail(1)} aria-label="Next products"><ArrowRight size={17} /></button>
        </div>
      </div>
      {error ? (
        <div className="message-box"><strong>Couldn't reach the collection.</strong><span>{error} Check that the backend is running and VITE_API_URL points to it.</span></div>
      ) : products.length === 0 ? (
        <div className="loading-rail"><span /> Getting the good stuff ready…</div>
      ) : (
        <div className="product-rail" ref={railRef}>
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} variant="rail" active={index === railIndex} onAdd={onAdd} />
          ))}
        </div>
      )}
      <div className="rail-footer"><span>Picked for real life, not just the photo</span><a href="#collection">See the whole collection <ArrowRight size={14} /></a></div>
    </section>
  );
}

export default ProductRail;
