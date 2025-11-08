import { useEffect, useState } from "react";
import { getCart } from "../api/cartApi";
import { checkout } from "../api/checkoutApi";
import ReceiptModal from "../components/ReceiptModal";

const CheckoutPage = () => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getCart();
        setCart(data);
      } catch {
        setMsg("Failed to load cart");
      }
    })();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const r = await checkout({ cartItems: cart.items, ...form });
      setReceipt(r);
      setMsg("");
    } catch {
      setMsg("Checkout failed");
    }
  };

  const formatPrice = (p) => `₹${(p / 100).toFixed(2)}`;

  return (
    <div className="h-[80vh]">
      <h2 className="text-[30px] font-extrabold mb-4">Checkout</h2>
      {msg && (
        <p role="alert" className="mb-3 text-sm text-red-700">
          {msg}
        </p>
      )}

      <form
        className="bg-white shadow-lg border border-gray-200 rounded-xl p-6 w-full max-w-md"
        onSubmit={submit}
      >
        <div className="mb-4">
          <label className="block text-sm font-medium text-[#324d67]">
            Name
          </label>
          <input
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#324d70] transition"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter your name"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-[#324d67]">
            Email
          </label>
          <input
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#324d70] transition"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </div>

        <button
          className="w-full max-w-[400px] px-3 py-2.5 rounded-[15px] border-none text-[20px] uppercase bg-[#324d67] text-white cursor-pointer transform transition-transform duration-500 ease-in-out hover:scale-105 hover:bg-[#324d70] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-[#324d67]"
          type="submit"
          disabled={!form.name || !form.email || cart.items.length === 0}
        >
          Place Order
        </button>

        {cart.items.length > 0 && (
          <p className="text-sm text-gray-600 mt-4 text-center">
            Total:{" "}
            <span className="font-semibold text-[#324d67]">
              {formatPrice(cart.total)}
            </span>
          </p>
        )}
      </form>

      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
    </div>
  );
};

export default CheckoutPage;
