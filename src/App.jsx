import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/$/, "");
const money = (amount) => `$${Number(amount).toFixed(2)}`;

function App() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All pieces");
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [railIndex, setRailIndex] = useState(0);
  const railRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/products`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("We couldn't load the collection.");
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") setError(fetchError.message);
      });
    return () => controller.abort();
  }, []);

  const categories = useMemo(
    () => ["All pieces", ...new Set(products.map((product) => product.category))],
    [products],
  );
  const filteredProducts =
    activeCategory === "All pieces"
      ? products
      : products.filter((product) => product.category === activeCategory);
  const bagCount = bag.reduce((total, item) => total + item.quantity, 0);
  const subtotal = bag.reduce((total, item) => total + item.price * item.quantity, 0);

  function addToBag(product) {
    setBag((items) => {
      const existing = items.find((item) => item.id === product.id);
      return existing
        ? items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...items, { ...product, quantity: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function changeQuantity(productId, amount) {
    setBag((items) =>
      items
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function moveRail(direction) {
    const rail = railRef.current;
    if (!rail) return;
    const nextIndex = Math.max(0, Math.min(products.length - 1, railIndex + direction));
    setRailIndex(nextIndex);
    const card = rail.children[nextIndex];
    if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  return (
    <div className="store">
      <div className="announcement">
        <span>Thoughtful everyday style</span>
        <span className="announcement-detail">Free shipping on orders over $100</span>
        <span className="announcement-right">Made for your kind of everyday <ArrowRight size={13} /></span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Wearwell home">wearwell<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="nav-active" href="#collection">Shop all</a>
          <a href="#collection">New in</a>
          <a href="#story">Our story</a>
        </nav>
        <div className="header-actions">
          <a className="account-link" href="#story">A little about us</a>
          <button className="bag-button" type="button" onClick={() => setBagOpen(true)} aria-label={`Open bag, ${bagCount} items`}>
            <ShoppingBag size={18} strokeWidth={1.7} />
            <span>Bag</span><span className="bag-count">{bagCount}</span>
          </button>
          <button className="mobile-menu" type="button" aria-label="Menu"><Menu size={21} /></button>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDIT — NO. 04</div>
            <h1>Good clothes.<br /><em>Good feeling.</em></h1>
            <p>Pieces you reach for on repeat. Easy to wear, lovely to live in, and chosen with you in mind.</p>
            <a className="primary-link" href="#collection">Meet your new favorites <ArrowRight size={16} /></a>
            <div className="hero-footnote"><span>01 / 04</span><span className="footnote-line" /><span>New season, softer edges</span></div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85" alt="Friends enjoying a sunny afternoon in their favorite outfits" />
            <div className="hero-image-label"><span>THE SOFT<br />STRUCTURE EDIT</span><span>01 — 04</span></div>
            <div className="round-stamp"><span>wear it<br />your way</span><ArrowDown size={16} /></div>
          </div>
        </section>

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
                <article className={`rail-card ${index === railIndex ? "rail-card-active" : ""}`} key={product.id}>
                  <div className="product-photo">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <button className="favorite-button" type="button" aria-label={`Save ${product.name}`}><Heart size={17} /></button>
                    <button className="quick-add" type="button" onClick={() => addToBag(product)}>Add to bag <Plus size={15} /></button>
                  </div>
                  <div className="product-details">
                    <div><h3>{product.name}</h3><span>{product.color}</span></div>
                    <strong>{money(product.price)}</strong>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="rail-footer"><span>Picked for real life, not just the photo</span><a href="#collection">See the whole collection <ArrowRight size={14} /></a></div>
        </section>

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
              <article className="grid-card" key={product.id}>
                <div className="grid-photo">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <button className="favorite-button" type="button" aria-label={`Save ${product.name}`}><Heart size={17} /></button>
                  <button className="grid-add" type="button" onClick={() => addToBag(product)}>Add to bag <Plus size={15} /></button>
                </div>
                <div className="product-details">
                  <div><h3>{product.name}</h3><span>{product.color}</span></div>
                  <strong>{money(product.price)}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section" id="story">
          <span className="eyebrow">A SMALL NOTE FROM US</span>
          <p>Getting dressed should feel like <em>you.</em></p>
          <a href="#collection">A little more about Wearwell <ArrowRight size={15} /></a>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#home">wearwell<span>.</span></a><span>Made for all the little things.</span><span>© Wearwell 2025</span></footer>

      {notice && <div className="toast" role="status"><Check size={16} /> {notice}</div>}

      {bagOpen && <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setBagOpen(false); }}>
        <aside className="bag-drawer" aria-label="Shopping bag">
          <div className="drawer-heading"><div><span className="eyebrow">YOUR GOOD THINGS</span><h2>Your bag <span>({bagCount})</span></h2></div><button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag"><X size={21} /></button></div>
          {bag.length === 0 ? <div className="empty-bag"><ShoppingBag size={30} strokeWidth={1.3} /><h3>Your bag's taking a little break.</h3><p>There's something lovely waiting on the rail.</p><button className="primary-link" type="button" onClick={() => setBagOpen(false)}>Back to the good stuff <ArrowRight size={15} /></button></div> : <>
            <div className="bag-items">{bag.map((item) => <div className="bag-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="bag-item-info"><h3>{item.name}</h3><span>{item.color}</span><strong>{money(item.price)}</strong><div className="quantity-control"><button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}><Minus size={13} /></button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}><Plus size={13} /></button></div></div>
              <button className="remove-item" type="button" onClick={() => setBag((items) => items.filter((product) => product.id !== item.id))} aria-label={`Remove ${item.name}`}><X size={16} /></button>
            </div>)}</div>
            <div className="drawer-summary"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping and any applicable taxes are calculated at checkout.</p><button className="checkout-button" type="button" onClick={() => setNotice("Checkout can be connected when you're ready.")}>Continue to checkout <ArrowRight size={16} /></button></div>
          </>}
        </aside>
      </div>}
    </div>
  );
}

export default App;
