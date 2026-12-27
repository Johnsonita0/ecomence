import React, { useMemo, useState } from "react";
import ProductCard from "./ProductCard.jsx";

function ProductCollection({ products, onAdd }) {
  const [activeCategory, setActiveCategory] = useState("All pieces");
  const categories = useMemo(
    () => ["All pieces", ...new Set(products.map((product) => product.category))],
    [products],
  );
  const filteredProducts =
    activeCategory === "All pieces"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <section className="collection-section" id="collection">
      <div className="collection-heading">
        <div><span className="eyebrow">FIND YOUR FEEL-GOOD FIT</span><h2>A few good things</h2></div>
        <p>Considered pieces for all the in-between moments<br className="desktop-break" /> that make up a day.</p>
      </div>
      <div className="category-tabs" role="tablist" aria-label="Filter products by category">
        {categories.map((category) => (
          <button className={activeCategory === category ? "category-active" : ""} type="button" role="tab" aria-selected={activeCategory === category} key={category} onClick={() => setActiveCategory(category)}>{category}</button>
        ))}
      </div>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

export default ProductCollection;
