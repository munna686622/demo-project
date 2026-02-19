import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT SIDE - LOGO + BRAND */}
        <Link to="/" className="flex items-center gap-3">
          
          {/* Logo Image */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/906/906324.png"
            alt="Nexora Logo"
            className="w-10 h-10 object-contain"
          />

          {/* Brand Name */}
          <span className="text-2xl md:text-3xl font-bold text-primary tracking-wide">
            Nexora
          </span>

        </Link>

        {/* RIGHT SIDE - MENU */}
        <div className="space-x-8 hidden md:flex items-center">
          <Link to="/about" className="hover:text-accent transition">
            About
          </Link>

          <Link to="/services" className="hover:text-accent transition">
            Services
          </Link>

          <Link to="/solutions" className="hover:text-accent transition">
            Solutions
          </Link>

          <Link to="/blog" className="hover:text-accent transition">
            Blog
          </Link>

          <Link
            to="/contact"
            className="bg-accent text-white px-5 py-2 rounded-lg hover:opacity-90 transition"
          >
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}
