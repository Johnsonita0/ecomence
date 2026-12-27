import React, { useMemo, useRef, useState } from "react";
import WardrobeProductDetails from "./WardrobeProductDetails.jsx";

function ProductRail({ products, error, onAdd }) {
  const [activeCategory, setActiveCategory] = useState("All pieces");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const railRef = useRef(null);
  const categories = useMemo(
    () => ["All pieces", ...new Set(products.map((product) => product.category))],
    [products],
  );
  const visibleProducts =
    activeCategory === "All pieces"
      ? products
      : products.filter((product) => product.category === activeCategory);
  const activeIndex = visibleProducts.length ? Math.min(selectedIndex, visibleProducts.length - 1) : 0;
  const selectedProduct = visibleProducts[activeIndex];

  function selectProduct(index) {
    setSelectedIndex(index);
    const rail = railRef.current;
    const item = rail && rail.children[index];
    if (item) item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  function moveSelection(direction) {
    selectProduct(Math.max(0, Math.min(visibleProducts.length - 1, activeIndex + direction)));
  }

  function filterByCategory(category) {
    setActiveCategory(category);
    setSelectedIndex(0);
  }

  return (
    <section className="rail-section" aria-labelledby="rail-title">
      <div className="section-topline">
        <div><span className="eyebrow">A GOOD PLACE TO START</span><h2 id="rail-title">On the rail <span>right now</span></h2></div>
        <div className="rail-controls">
          <button type="button" onClick={() => moveSelection(-1)} disabled={activeIndex === 0} aria-label="Previous product">Previous</button>
          <button type="button" onClick={() => moveSelection(1)} disabled={activeIndex >= visibleProducts.length - 1} aria-label="Next product">Next</button>
        </div>
      </div>
      {error ? (
        <div className="message-box"><strong>Couldn't reach the collection.</strong><span>{error} Check that the backend is running and VITE_API_URL points to it.</span></div>
      ) : products.length === 0 ? (
        <div className="loading-rail"><span /> Getting the good stuff ready…</div>
      ) : (
        <div className="wardrobe-scene">
          <div className="wardrobe-filters" role="tablist" aria-label="Filter wardrobe products">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? "wardrobe-filter active" : "wardrobe-filter"}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                key={category}
                onClick={() => filterByCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="wardrobe-rail">
            <div className="wardrobe-rod" aria-hidden="true" />
            <div className="wardrobe-items" ref={railRef}>
              {visibleProducts.map((product, index) => (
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
