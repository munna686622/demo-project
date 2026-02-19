export default function Footer() {
  return (
    <footer className="bg-primary text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        <div>
          <h3 className="text-xl font-bold mb-4">
            Nexora Technologies
          </h3>
          <p className="text-sm">
            Engineering the Future of Digital Enterprises.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>About</li>
            <li>Services</li>
            <li>Solutions</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <p className="text-sm">
            info@nexora.com
          </p>
          <p className="text-sm">
            +91 9876543210
          </p>
        </div>

      </div>

      <div className="text-center text-sm mt-10 text-gray-400">
        © {new Date().getFullYear()} Nexora Technologies. All rights reserved.
      </div>
    </footer>
  );
}
