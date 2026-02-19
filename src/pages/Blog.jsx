import { blogs } from "../data/blogs";

export default function Blog() {
  return (
    <section className="pt-32 pb-24 bg-lightbg">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary">
            Insights & Articles
          </h2>
          <p className="mt-4 text-gray-600">
            Latest trends, insights and enterprise technology updates.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-xs text-gray-400 mb-2">
                  {blog.date}
                </p>

                <h3 className="font-semibold text-lg mb-3 text-primary group-hover:text-accent transition">
                  {blog.title}
                </h3>

                <p className="text-gray-600 text-sm mb-6">
                  {blog.excerpt}
                </p>

                <button className="text-accent font-medium text-sm hover:underline">
                  Read More →
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
