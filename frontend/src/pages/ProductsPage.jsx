import { useEffect, useState } from "react";
import { fetchProducts } from "../api/productsApi";
import { addToCart } from "../api/cartApi";
import ProductCard from "../components/ProductCard";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch {
        setMsg("Failed to load products");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleAdd = async (id) => {
    try {
      await addToCart(id, 1);
      setMsg("Added to cart");
      setTimeout(() => setMsg(""), 1500);
    } catch {
      setMsg("Failed to add to cart");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="h[80vh]">
      {msg && (
        <p role="alert" className="mb-3 text-sm text-indigo-700">
          {msg}
        </p>
      )}

      <div className="text-center my-10 text-[#324d67]">
        <h2 className="text-[40px] font-extrabold">Best Selling Products</h2>
        <p className="text-base font-extralight">Products of many variations</p>
      </div>

      <div className="flex flex-wrap justify-between gap-4 mt-5 w-full">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={handleAdd} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
