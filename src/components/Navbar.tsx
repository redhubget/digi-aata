import { Link } from "react-router-dom";
import DigiLogo from "../assets/Digilogo.jpg";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      
      {/* Logo + Name */}
      <Link to="/" className="flex items-center gap-3">
        <img
          src={DigiLogo}
          alt="Digi-Aata Logo"
          className="h-10 w-10 object-cover rounded-full"
        />
        <span className="text-2xl font-bold text-gray-900 tracking-wide">
          Digi-Aata
        </span>
      </Link>

      {/* Right Side Links */}
      <div className="flex items-center gap-6">
        <Link to="/" className="text-gray-700 hover:text-accent transition">Home</Link>
        <Link to="/products" className="text-gray-700 hover:text-accent transition">Products</Link>
        <Link to="/about" className="text-gray-700 hover:text-accent transition">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;
