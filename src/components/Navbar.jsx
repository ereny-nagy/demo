import { FaCartArrowDown, FaHeart, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="flex relative justify-between items-center mr-5 text-white ">
      <div className="text-3xl font-bold italic">Demo</div>
      <div>
        <ul className="flex items-center gap-6">
          <Link
            to="/"
            className=" hover:underline hover:font-bold hover:cursor-pointer"
          >
            Home
          </Link>
          <Link
            to="/"
            className=" hover:underline hover:font-bold hover:cursor-pointer"
          >
            Products
          </Link>
          <Link
            to="/"
            className=" hover:underline hover:font-bold hover:cursor-pointer"
          >
            About
          </Link>
          <Link
            to="/"
            className=" hover:underline hover:font-bold hover:cursor-pointer"
          >
            Contact
          </Link>
        </ul>
      </div>
      <input className="flex justify-between w-[300px] h-[30px] bg-white text-blue-500 rounded-2xl p-2 items-center ">
        seach <FaSearch />
      </input>
      <div className="flex justify-between items-center text-xl gap-5">
        <Link to="/cart">
          <FaCartArrowDown />
        </Link>
        <FaHeart />
      </div>
    </div>
  );
}

export default Navbar;
