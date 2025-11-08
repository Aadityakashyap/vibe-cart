const ReceiptModal = ({ receipt, onClose }) => {
  if (!receipt) return null;

  const formatPrice = (p) => `₹${(p / 100).toFixed(2)}`;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full text-[#324d67] relative animate-[fadeIn_0.3s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-extrabold mb-4 text-center text-[#324d67]">
          Receipt
        </h3>

        <div className="text-sm mb-6 text-center text-gray-600">
          <p className="font-medium text-lg text-[#324d67]">
            Total:{" "}
            <span className="text-[#f02d34] font-bold">
              {formatPrice(receipt.total)}
            </span>
          </p>
          <p className="text-gray-500">
            {new Date(receipt.timestamp).toLocaleString()}
          </p>
        </div>

        <div className="divide-y divide-gray-200 border-t border-b border-gray-200 mb-6">
          {receipt.items.map((i) => (
            <div
              key={i.productId}
              className="flex justify-between py-2 text-sm sm:text-base"
            >
              <span className="font-medium">
                {i.name} × {i.qty}
              </span>
              <span className="font-semibold text-[#324d67]">
                {formatPrice(i.price * i.qty)}
              </span>
            </div>
          ))}
        </div>

        <button
          className="w-full max-w-[400px] mx-auto block px-3 py-2.5 rounded-[15px] text-[18px] font-semibold uppercase bg-[#324d67] text-white cursor-pointer hover:bg-[#3b5a80]"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ReceiptModal;
