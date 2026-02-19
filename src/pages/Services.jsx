import { services } from "../data/services";

export default function Services() {
  return (
    <section className="pt-32 pb-20 bg-lightbg">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              {/* IMAGE */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />

              {/* CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PROCESS SECTION */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold mb-6 text-primary text-center">
            Our Process
          </h3>

          <div className="grid md:grid-cols-4 gap-6 text-center">
            {["Discovery", "Strategy", "Development", "Deployment"].map(
              (step, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded shadow hover:shadow-md transition"
                >
                  <h4 className="font-semibold">{step}</h4>
                </div>
              )
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
