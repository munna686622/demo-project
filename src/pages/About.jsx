export default function About() {
  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 space-y-24">

        {/* COMPANY INTRO */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div>
            <h2 className="text-4xl font-bold text-primary mb-6">
              About Nexora Technologies
            </h2>

            <p className="text-gray-600 text-lg">
              Nexora Technologies is a modern IT services company specializing in
              digital transformation, cloud engineering, AI automation, and
              enterprise-grade software solutions.
            </p>

            <p className="mt-4 text-gray-600">
              We partner with forward-thinking organizations to build scalable,
              secure, and future-ready digital ecosystems.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978"
              alt="Corporate Meeting"
              className="rounded-2xl shadow-xl"
            />
          </div>

        </div>

        {/* MISSION & VISION */}
        <div className="grid md:grid-cols-2 gap-10">
          
          <div className="bg-lightbg p-8 rounded-2xl shadow-md hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
              alt="Mission"
              className="rounded-xl mb-6 h-40 w-full object-cover"
            />
            <h3 className="font-semibold text-2xl mb-4 text-primary">
              Our Mission
            </h3>
            <p className="text-gray-600">
              To empower businesses through innovative, scalable, and secure
              technology solutions that drive measurable growth.
            </p>
          </div>

          <div className="bg-lightbg p-8 rounded-2xl shadow-md hover:shadow-lg transition">
            <img
              src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
              alt="Vision"
              className="rounded-xl mb-6 h-40 w-full object-cover"
            />
            <h3 className="font-semibold text-2xl mb-4 text-primary">
              Our Vision
            </h3>
            <p className="text-gray-600">
              To become a globally recognized enterprise technology partner
              known for innovation, excellence, and long-term impact.
            </p>
          </div>

        </div>

        {/* LEADERSHIP */}
        <div>
          <h3 className="text-3xl font-bold mb-12 text-primary text-center">
            Leadership Team
          </h3>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                name: "John Anderson",
                role: "Chief Executive Officer",
                img: "https://images.unsplash.com/photo-1502767089025-6572583495b0",
              },
              {
                name: "Sarah Williams",
                role: "Chief Technology Officer",
                img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
              },
              {
                name: "Michael Roberts",
                role: "Chief Operations Officer",
                img: "https://images.unsplash.com/photo-1502767089025-6572583495b0",
              },
            ].map((leader, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition text-center"
              >
                <img
                  src={leader.img}
                  alt={leader.name}
                  className="rounded-full w-36 h-36 mx-auto mb-6 object-cover"
                />

                <h4 className="font-semibold text-xl">
                  {leader.name}
                </h4>

                <p className="text-gray-500 text-sm mt-2">
                  {leader.role}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
