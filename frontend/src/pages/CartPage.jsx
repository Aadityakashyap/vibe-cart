import { useEffect, useState } from "react";
import { getCart, removeFromCart, updateCartItem } from "../api/cartApi";
import CartItem from "../components/CartItem";

const CartPage = ({ setRoute }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [msg, setMsg] = useState("");
  const [totalQty, setTotalQty] = useState("");

  const refresh = async () => {
    try {
      const data = await getCart();
      setCart(data);
      const totalProducts = data?.items?.reduce(
        (sum, item) => sum + item.qty,
        0
      );
      setTotalQty(totalProducts);
    } catch {
      setMsg("Failed to load cart");
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const onUpdate = async (productId, qty) => {
    try {
      const data = await updateCartItem(productId, qty);
      setCart(data);
    } catch {
      setMsg("Failed to update item");
    }
  };

  const onRemove = async (productId) => {
    try {
      const data = await removeFromCart(productId);
      setCart(data);
    } catch {
      setMsg("Failed to remove item");
    }
  };

  const formatPrice = (p) => `₹${(p / 100).toFixed(2)}`;

  return (
    <div className="h[80vh]">
      <div className="flex items-center text-[18px] font-medium cursor-pointer gap-2.5 border-none bg-transparent mb-2.5">
        <span className="text-[30px] font-extrabold">Your Cart</span>
        <span className="text-[30px] font-semibold text-[#f02d34]">
          ({totalQty} items)
        </span>
      </div>
      {msg && (
        <p role="alert" className="mb-3 text-sm text-red-700">
          {msg}
        </p>
      )}
      <div className="bg-white border rounded-lg">
        {cart.items.length === 0 ? (
          <div className="m-10 text-center">
            <h3 className="font-semibold text-[20px]">
              Your shopping bag is empty
            </h3>
          </div>
        ) : (
          <div>
            {cart.items.map((i) => (
              <CartItem
                key={i.productId}
                item={i}
                onUpdate={onUpdate}
                onRemove={onRemove}
              />
            ))}
            <hr />
            <div className="relative w-full py-4 px-8">
              <div className="flex justify-end gap-4 font-semibold">
                <h3 className="text-[22px]">Subtotal:</h3>
                <h3 className="text-[22px]">{formatPrice(cart.total)}</h3>
              </div>
              <div className="w-[400px] mx-auto">
                <button
                  type="button"
                  className="w-full max-w-[400px] px-3 py-2.5 rounded-[15px] border-none text-[20px] mt-10 uppercase bg-[#324d67] text-white cursor-pointer transform transition-transform duration-500 ease-in-out hover:scale-105"
                  onClick={() => setRoute("checkout")}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
