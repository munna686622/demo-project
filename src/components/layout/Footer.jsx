import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Nexora Technologies
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Nexora Technologies is a global IT services company
              delivering enterprise-grade cloud, AI, and digital
              transformation solutions.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-accent transition text-xl">
                🔵
              </a>
              <a href="#" className="hover:text-accent transition text-xl">
                🐦
              </a>
              <a href="#" className="hover:text-accent transition text-xl">
                💼
              </a>
              <a href="#" className="hover:text-accent transition text-xl">
                📸
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white transition">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>Digital Transformation</li>
              <li>Cloud Engineering</li>
              <li>AI & Automation</li>
              <li>Custom Software</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">
              Contact Us
            </h4>
            <p className="text-sm text-gray-300 mb-3">
              📍 501 Business Tower, Cyber City,
              Bangalore, India
            </p>
            <p className="text-sm text-gray-300">
              📧 info@nexora.com
            </p>
            <p className="text-sm text-gray-300 mt-2">
              📞 +91 9876543210
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-600 mt-12 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Nexora Technologies. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
