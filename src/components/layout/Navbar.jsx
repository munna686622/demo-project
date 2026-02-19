import { Link } from "react-router-dom";

export default function Navbar(){
  return (
    <nav className="bg-white shadow fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <Link to="/" className="font-bold text-primary">Nexora</Link>
        <div className="space-x-6">
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/solutions">Solutions</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact" className="text-accent">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
