import React, { useMemo, useState } from "react";
import ProductCard from "./ProductCard.jsx";

function ProductCollection({
  products,
  onAdd,
  error,
  pageSize,
  eyebrow = "FIND YOUR FEEL-GOOD FIT",
  heading = "A few good things",
}) {
  const [activeCategory, setActiveCategory] = useState("All pieces");
  const [currentPage, setCurrentPage] = useState(1);
  const categories = useMemo(
    () => ["All pieces", ...new Set(products.map((product) => product.category))],
    [products],
  );
  const filteredProducts =
    activeCategory === "All pieces"
      ? products
      : products.filter((product) => product.category === activeCategory);
  const pageCount = pageSize ? Math.max(1, Math.ceil(filteredProducts.length / pageSize)) : 1;
  const displayedPage = Math.min(currentPage, pageCount);
  const displayedProducts = pageSize
    ? filteredProducts.slice((displayedPage - 1) * pageSize, displayedPage * pageSize)
    : filteredProducts;

  function changePage(page) {
    setCurrentPage(page);
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="collection-section" id="collection">
      <div className="collection-heading">
        <div><span className="eyebrow">{eyebrow}</span><h2>{heading}</h2></div>
        <p>Considered pieces for all the in-between moments<br className="desktop-break" /> that make up a day.</p>
      </div>
      <div className="category-tabs" role="tablist" aria-label="Filter products by category">
        {categories.map((category) => (
          <button className={activeCategory === category ? "category-active" : ""} type="button" role="tab" aria-selected={activeCategory === category} key={category} onClick={() => { setActiveCategory(category); setCurrentPage(1); }}>{category}</button>
        ))}
      </div>
      {error ? (
        <div className="message-box" role="alert">
          <strong>Couldn't load the collection.</strong>
          <span>{error} Check that the backend is available and VITE_API_URL is correct.</span>
        </div>
      ) : (
        <div className="product-grid">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      )}
      {!error && pageSize && pageCount > 1 && (
        <nav className="pagination" aria-label="Product pages">
          <span className="pagination-summary">
            Showing {(displayedPage - 1) * pageSize + 1}-{Math.min(displayedPage * pageSize, filteredProducts.length)} of {filteredProducts.length} pieces
          </span>
          <div className="pagination-controls">
            <button type="button" onClick={() => changePage(displayedPage - 1)} disabled={displayedPage === 1}>Previous</button>
            {Array.from({ length: pageCount }, (_, index) => {
              const page = index + 1;
              return (
                <button
                  type="button"
                  key={page}
                  aria-label={`Page ${page}`}
                  aria-current={page === displayedPage ? "page" : undefined}
                  onClick={() => changePage(page)}
                >
                  {page}
                </button>
              );
            })}
            <button type="button" onClick={() => changePage(displayedPage + 1)} disabled={displayedPage === pageCount}>Next</button>
          </div>
        </nav>
      )}
    </section>
  );
}

export default ProductCollection;
