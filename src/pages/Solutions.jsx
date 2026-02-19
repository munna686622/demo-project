export default function Solutions() {
  const industries = [
    "FinTech",
    "Healthcare",
    "E-commerce",
    "Logistics",
    "SaaS",
  ];

  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Industry Solutions
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {industries.map((industry, i) => (
            <div key={i} className="bg-lightbg p-8 rounded-xl shadow">
              <h3 className="font-semibold text-xl mb-3">
                {industry}
              </h3>
              <p className="text-gray-600 text-sm">
                Tailored digital solutions for {industry} enterprises.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
