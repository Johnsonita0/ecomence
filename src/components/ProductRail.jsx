import React, { useRef, useState } from "react";
import WardrobeProductDetails from "./WardrobeProductDetails.jsx";

function ProductRail({ products, error, onAdd }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const railRef = useRef(null);
  const activeIndex = products.length ? Math.min(selectedIndex, products.length - 1) : 0;
  const selectedProduct = products[activeIndex];

  function selectProduct(index) {
    setSelectedIndex(index);
    const rail = railRef.current;
    const item = rail && rail.children[index];
    if (item) item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  function moveSelection(direction) {
    selectProduct(Math.max(0, Math.min(products.length - 1, activeIndex + direction)));
  }

  return (
    <section className="rail-section" aria-labelledby="rail-title">
      <div className="section-topline">
        <div><span className="eyebrow">A GOOD PLACE TO START</span><h2 id="rail-title">On the rail <span>right now</span></h2></div>
        <div className="rail-controls">
          <span className="rail-count">{String(activeIndex + 1).padStart(2, "0")} <i>/ {String(products.length).padStart(2, "0")}</i></span>
          <button type="button" onClick={() => moveSelection(-1)} disabled={activeIndex === 0} aria-label="Previous product">Previous</button>
          <button type="button" onClick={() => moveSelection(1)} disabled={activeIndex >= products.length - 1} aria-label="Next product">Next</button>
        </div>
      </div>
      {error ? (
        <div className="message-box"><strong>Couldn't reach the collection.</strong><span>{error} Check that the backend is running and VITE_API_URL points to it.</span></div>
      ) : products.length === 0 ? (
        <div className="loading-rail"><span /> Getting the good stuff ready…</div>
      ) : (
        <div className="wardrobe-scene">
          <div className="wardrobe-rail">
            <div className="wardrobe-rod" aria-hidden="true" />
            <div className="wardrobe-items" ref={railRef}>
              {products.map((product, index) => (
                <button
                  className={index === activeIndex ? "wardrobe-item selected" : "wardrobe-item"}
                  type="button"
                  key={product.id}
                  aria-pressed={index === activeIndex}
                  onClick={() => selectProduct(index)}
                >
                  <span className="wardrobe-hanger" aria-hidden="true"><span /></span>
                  <span className="wardrobe-item-image"><img src={product.image} alt="" loading="lazy" /></span>
                  <span className="wardrobe-item-name">{product.name}</span>
                </button>
              ))}
            </div>
          </div>
          <WardrobeProductDetails product={selectedProduct} onAdd={onAdd} />
        </div>
      )}
      <div className="rail-footer"><span>Picked for real life, not just the photo</span><a href="#collection">See the whole collection</a></div>
    </section>
  );
}

export default ProductRail;
