export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Rahul Mehta",
      role: "CTO, FinEdge",
      image:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600",
      message:
        "Nexora transformed our infrastructure with outstanding execution and strategy.",
    },
    {
      id: 2,
      name: "Anita Sharma",
      role: "CEO, HealthSync",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600",
      message:
        "Professional team, enterprise mindset and exceptional results across all projects.",
    },
    {
      id: 3,
      name: "Vikram Singh",
      role: "Product Head, TechWave",
      image:
        "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600",
      message:
        "Their solutions helped scale our architecture with zero compromise on quality.",
    },
  ];

  return (
    <section className="py-24 bg-lightbg">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-gray-600">
            Trusted by enterprise leaders worldwide.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8 text-6xl text-accent opacity-20">
                “
              </div>

              {/* Message */}
              <p className="text-gray-700 mb-6 italic relative z-10">
                {item.message}
              </p>

              {/* Rating */}
              <div className="flex mb-4 text-yellow-400">
                ★ ★ ★ ★ ★
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-primary">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
