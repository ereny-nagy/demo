import m from "../assets/m.webp";
import { useCart } from "./CartContext";

function Cards() {
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: "Samsung s6",
      price: 360,
      image: m,
      desc: "Nice phone",
    },
    {
      id: 2,
      name: "iPhone 13",
      price: 800,
      image: m,
      desc: "Apple phone",
    },
    {
      id: 3,
      name: "Huawei",
      price: 500,
      image: m,
      desc: "Good camera",
    },
  ];

  return (
    <div className="flex gap-6 flex-wrap justify-center">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-gray-100 rounded-2xl shadow-md p-4 w-72 hover:scale-105 transition duration-300"
        >
          <img src={product.image} alt="phone" className="mx-auto" />

          <hr className="my-3" />

          <h2 className="text-lg font-semibold">{product.name}</h2>
          <p className="text-gray-600">${product.price}</p>

          <p className="text-sm text-gray-500 mt-2">{product.desc}</p>

          <button
            onClick={() => addToCart(product)}
            className="px-2 py-1 rounded-xl bg-green-600 text-white"
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cards;
