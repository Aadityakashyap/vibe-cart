import { useState } from "react";
import ProductsPage from "./pages/ProductsPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";

const App = () => {
  const [route, setRoute] = useState("products");

  return (
    <div>
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Vibe Cart</h1>
          <nav className="flex gap-2">
            <button className="nav-btn" onClick={() => setRoute("products")}>
              Products
            </button>
            <button className="nav-btn" onClick={() => setRoute("cart")}>
              Cart
            </button>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">
        {route === "products" && <ProductsPage />}
        {route === "cart" && <CartPage setRoute={setRoute} />}
        {route === "checkout" && <CheckoutPage />}
      </main>
      <hr />
      <footer className="text-[#324d67] text-center py-4 px-2.5 font-bold flex flex-col items-center justify-center">
        <p>© 2025 Vibe Commerce. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
