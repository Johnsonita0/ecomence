import React, { useEffect, useRef, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import CartDrawer from "../components/CartDrawer.jsx";
import HeroSection from "../components/HeroSection.jsx";
import MobileBottomNav from "../components/MobileBottomNav.jsx";
import MobileMoreMenu from "../components/MobileMoreMenu.jsx";
import ProductCollection from "../components/ProductCollection.jsx";
import ProductRail from "../components/ProductRail.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import StoreHeader from "../components/StoreHeader.jsx";
import StoryNote from "../components/StoryNote.jsx";
import Toast from "../components/Toast.jsx";
import { ShoppingCart } from "lucide-react";

const DEFAULT_API_URL = import.meta.env.PROD
  ? "https://ecomencebaackend.vercel.app"
  : "http://localhost:4000";
const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, "");

function StorePage() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, "") || "/";
  const isShopPage = pathname === "/shop";
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [flyingItem, setFlyingItem] = useState(null);
  const flightId = useRef(0);

  useEffect(() => {
    if (location.hash) {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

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

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function changeQuantity(productId, amount) {
    setCart((items) =>
      items
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function toggleCart() {
    setCartOpen((open) => !open);
  }

  function addToCart(product, sourceElement) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      return existing
        ? items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...items, { ...product, quantity: 1 }];
    });

    setNotice(`${product.name} added to your cart`);
    window.setTimeout(() => setNotice(""), 2200);

    const sourceImage =
      sourceElement?.closest(".wardrobe-detail-panel")?.querySelector(".wardrobe-detail-image img") ||
      sourceElement?.closest(".grid-card")?.querySelector(".grid-photo img");
    const cartTarget = document.querySelector(".floating-cart-button");

    if (
      !sourceImage ||
      !cartTarget ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const source = sourceImage.getBoundingClientRect();
    const target = cartTarget.getBoundingClientRect();
    flightId.current += 1;
    setFlyingItem({
      id: flightId.current,
      src: sourceImage.currentSrc || sourceImage.src,
      left: source.left,
      top: source.top,
      width: source.width,
      height: source.height,
      x: target.left + target.width / 2 - (source.left + source.width / 2),
      y: target.top + target.height / 2 - (source.top + source.height / 2),
    });
  }

  if (pathname !== "/" && !isShopPage) return <Navigate to="/" replace />;

  return (
    <div className={cartOpen ? "store cart-open" : "store"}>
      <StoreHeader cartOpen={cartOpen} onToggleCart={toggleCart} />
      <main id={isShopPage ? "shop" : "home"}>
        {isShopPage ? (
          <ProductCollection
            products={products}
            onAdd={addToCart}
            error={error}
            pageSize={8}
            eyebrow="THE COLLECTION"
            heading="Shop all pieces"
          />
        ) : (
          <>
            <HeroSection />
            <ProductRail products={products} error={error} onAdd={addToCart} />
            <ProductCollection products={products} onAdd={addToCart} />
            <StoryNote />
          </>
        )}
      </main>
      <SiteFooter />
      <Toast>{notice}</Toast>
      <MobileBottomNav
        cartOpen={cartOpen}
        onToggleCart={toggleCart}
        onOpenMore={() => setMoreOpen(true)}
      />
      <button
        className="floating-cart-button"
        data-cart-target
        type="button"
        onClick={toggleCart}
        aria-label="Toggle cart"
        aria-expanded={cartOpen}
        aria-hidden={cart.length === 0 || cartOpen}
        tabIndex={cart.length === 0 || cartOpen ? -1 : 0}
        style={{
          visibility: cart.length === 0 || cartOpen ? "hidden" : "visible",
          pointerEvents: cart.length === 0 || cartOpen ? "none" : "auto",
        }}
      >
        <ShoppingCart size={20} strokeWidth={1.8} />
      </button>
      <MobileMoreMenu isOpen={moreOpen} onClose={() => setMoreOpen(false)} />
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        subtotal={subtotal}
        onClose={() => setCartOpen(false)}
        onClear={() => setCart([])}
        onChangeQuantity={changeQuantity}
        onRemove={(productId) => setCart((items) => items.filter((item) => item.id !== productId))}
        onCheckout={() => setNotice("Checkout can be connected when you're ready.")}
      />
      {flyingItem && (
        <img
          key={flyingItem.id}
          className="cart-flight"
          src={flyingItem.src}
          alt=""
          aria-hidden="true"
          style={{
            left: `${flyingItem.left}px`,
            top: `${flyingItem.top}px`,
            width: `${flyingItem.width}px`,
            height: `${flyingItem.height}px`,
            "--cart-flight-x": `${flyingItem.x}px`,
            "--cart-flight-y": `${flyingItem.y}px`,
          }}
          onAnimationEnd={() => setFlyingItem((current) => current?.id === flyingItem.id ? null : current)}
        />
      )}
    </div>
  );
}

export default StorePage;
