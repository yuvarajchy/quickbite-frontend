import { restaurants } from "../lib/data";

export default function Restaurants() {
  return (
    <section id="restaurants" className="mt-16 scroll-mt-24">
      <h2 className="text-3xl font-bold">Popular Restaurants</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <article
            key={restaurant.name}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div
              aria-hidden="true"
              className={`flex h-32 items-center justify-center ${restaurant.color}`}
            >
              <span className="text-6xl transition group-hover:scale-125">
                {restaurant.icon}
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{restaurant.name}</h3>
                <span className="rounded-full bg-brand-light px-2.5 py-1 text-sm font-bold text-brand">
                  ★ {restaurant.rating}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{restaurant.cuisine}</p>
              <p className="mt-3 text-sm text-muted">⏱ {restaurant.time}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}