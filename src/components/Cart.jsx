import { useCart } from "./CartContext";

function Cart() {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity } =
    useCart();

  const grandTotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div className="p-10 max-w-6xl mx-auto h-[90vh] flex flex-col">
      <h1 className="text-3xl font-bold mb-5 flex-shrink-0">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-white mt-40 flex justify-center items-center">
          Your cart is empty 😢
        </p>
      ) : (
        <div className="flex flex-col flex-grow overflow-hidden border border-gray-200 rounded-xl bg-white shadow-sm">
          <div className="flex justify-between items-center p-5 font-bold border-b border-gray-300 bg-gray-50 text-gray-700 flex-shrink-0">
            <p className="w-1/3 text-center sm:text-left">Product</p>
            <p className="w-1/4 text-center">Quantity</p>
            <p className="w-1/6 text-center">Total</p>
            <p className="w-1/6 text-right">Action</p>
          </div>

          <div className="flex-grow overflow-y-auto p-5 space-y-4 custom-scrollbar">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-blue-200 p-4 rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 w-1/3">
                  <img
                    src={item.m}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{item.name}</p>
                    <p className="text-red-600 text-sm">${item.price}</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 w-1/4">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="w-8 h-8 flex items-center justify-center bg-white border border-gray-300 rounded-full hover:bg-gray-100 font-bold"
                  >
                    -
                  </button>
                  <span className="text-lg font-semibold w-5 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="w-8 h-8 flex items-center justify-center bg-white border border-gray-300 rounded-full hover:bg-gray-100 font-bold"
                  >
                    +
                  </button>
                </div>

                <div className="text-lg font-semibold text-green-700 w-1/6 text-center">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <div className="w-1/6 text-right">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 border-t border-gray-300 bg-gray-50 flex justify-between items-center flex-shrink-0">
            <p className="text-gray-500 text-sm italic">
              Items in cart: {cartItems.length}
            </p>
            <h2 className="text-2xl font-bold">
              Total:{" "}
              <span className="text-green-800 ml-2">
                ${grandTotal.toFixed(2)}
              </span>
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
