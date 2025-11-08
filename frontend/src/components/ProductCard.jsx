const ProductCard = ({ product, onAdd }) => {
  const formatPrice = (p) => `₹${(p / 100).toFixed(2)}`;

  return (
    <div className="card">
      <div className="cursor-pointer transform transition-transform duration-500 ease-in-out hover:scale110 text-[#324d67]">
        <img
          src="https://i.pinimg.com/474x/3d/2d/22/3d2d2285a8c642110f48a62522dd51fd.jpg"
          width={250}
          height={250}
          className="rounded-[15px] bg-[#ebebeb] transform transition-transform duration-500 ease-in-out"
        />
        <p className="font-semibold">{product.name}</p>
        <p className="font-extrabold mt-1.5 text-black">
          {formatPrice(product.price)}
        </p>
      </div>

      <div className="mt-4">
        <button
          className="w-full max-w-[400px] px-3 py-2.5 rounded-[15px] border-none text-[20px] uppercase bg-[#324d67] text-white cursor-pointer hover:bg-[#3b5a80]"
          onClick={() => onAdd(product.id)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
