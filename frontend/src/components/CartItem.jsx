const CartItem = ({ item, onUpdate, onRemove }) => {
  const formatPrice = (p) => `₹${(p / 100).toFixed(2)}`;

  return (
    <div className="flex justify-between gap-8 p-5 cart-item">
      <div className="flex gap-8">
        <img
          src="https://i.pinimg.com/474x/3d/2d/22/3d2d2285a8c642110f48a62522dd51fd.jpg"
          className="w-[180px] h-[150px] rounded-[15px] bg-[#ebebeb]"
        />
        <div className="flex flex-col justify-center">
          <h5 className="text-[24px]">{item.name}</h5>
          <h4 className="text-[20px]">{formatPrice(item.price)}</h4>
        </div>
      </div>
      <div className="flex justify-between items-center gap-8">
        <>
          <p className="border border-gray-400 p-1.5">
            <span
              className="text-[16px] py-1.5 px-3 cursor-pointer border-r border-gray-400 text-[#f02d34]"
              onClick={
                item?.qty === 1
                  ? undefined
                  : () => onUpdate(item.productId, Number(item?.qty - 1))
              }
            >
              -
            </span>
            <span className="py-1.5 px-3 cursor-pointer border-r border-gray-400 text-[20px]">
              {item.qty}
            </span>
            <span
              className="text-[16px] py-1.5 px-3 cursor-pointer text-[rgb(49,168,49)]"
              onClick={() => onUpdate(item.productId, Number(item?.qty + 1))}
            >
              +
            </span>
          </p>
        </>
        <button
          type="button"
          className="w-full max-w-[400px] px-3 py-2.5 rounded-[15px] border-none text-[20px] uppercase bg-[#f02d34] text-white cursor-pointer"
          onClick={() => onRemove(item.productId)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
