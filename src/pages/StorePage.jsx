import React, { useEffect, useState } from "react";
import BagDrawer from "../components/BagDrawer.jsx";
import HeroSection from "../components/HeroSection.jsx";
import MobileBottomNav from "../components/MobileBottomNav.jsx";
import MobileMoreMenu from "../components/MobileMoreMenu.jsx";
import ProductCollection from "../components/ProductCollection.jsx";
import ProductRail from "../components/ProductRail.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import StoreHeader from "../components/StoreHeader.jsx";
import StoryNote from "../components/StoryNote.jsx";
import Toast from "../components/Toast.jsx";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/$/, "");

function StorePage() {
  const [products, setProducts] = useState([]);
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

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

  return (
    <div className="store">
      <StoreHeader bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />
      <main id="home">
        <HeroSection />
        <ProductRail products={products} error={error} onAdd={addToBag} />
        <ProductCollection products={products} onAdd={addToBag} />
        <StoryNote />
      </main>
      <SiteFooter />
      <Toast>{notice}</Toast>
      <MobileBottomNav
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenMore={() => setMoreOpen(true)}
      />
      <MobileMoreMenu isOpen={moreOpen} onClose={() => setMoreOpen(false)} />
      <BagDrawer
        isOpen={bagOpen}
        items={bag}
        subtotal={subtotal}
        onClose={() => setBagOpen(false)}
        onChangeQuantity={changeQuantity}
        onRemove={(productId) => setBag((items) => items.filter((item) => item.id !== productId))}
        onCheckout={() => setNotice("Checkout can be connected when you're ready.")}
      />
    </div>
  );
}

export default StorePage;
