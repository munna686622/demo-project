export default function Hero() {
  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight">
            Engineering the Future of Digital Enterprises
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Nexora Technologies empowers enterprises with scalable cloud
            solutions, AI-driven automation, and enterprise-grade software
            development for long-term digital success.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-accent text-white px-6 py-3 rounded-lg hover:scale-105 transition duration-300 shadow-md">
              Get Started
            </button>

            <button className="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition duration-300">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 text-center">
            <div>
              <h3 className="text-2xl font-bold text-primary">10+</h3>
              <p className="text-sm text-gray-500">Years Experience</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary">150+</h3>
              <p className="text-sm text-gray-500">Enterprise Clients</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary">250+</h3>
              <p className="text-sm text-gray-500">Projects Delivered</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692"
            alt="Corporate Team"
            className="rounded-2xl shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}
