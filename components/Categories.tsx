import { categories } from "../lib/data";

export default function Categories() {
  return (
    <section>
      <h2 className="text-3xl font-bold">Browse by Category</h2>
      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {categories.map((category) => (
          <div
            key={category.name}
            className="group flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
          >
            <span
              aria-hidden="true"
              className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl transition group-hover:scale-110 ${category.color}`}
            >
              {category.icon}
            </span>
            <span className="text-sm font-bold group-hover:text-brand">
              {category.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}