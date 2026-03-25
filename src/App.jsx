import { Route, Routes } from "react-router-dom";
import Cards from "./components/Cards";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";

function App() {
  return (
    <div className="bg-gradient-to-tr from-blue-700 to-blue-400 h-screen p-5 ">
      <Navbar />
      <div className="mt-5">
        <Routes>
          <Route path="/" element={<Cards />} />
        </Routes>
        <Routes>
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
