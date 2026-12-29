import Navbar from "../components/Navbar";
import SearchForm from "../components/SearchForm";
import { categories, restaurants } from "../lib/data";

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero section */}
      <section className="bg-brand-light">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h1 className="text-3xl font-bold">
            Hungry? Order your favourite
            <span className="block text-brand">food, delivered fast.</span>
          </h1>
          <p className="mt-2 text-sm text-muted">
            Browse restaurants near you and track your order live.
          </p>
          <SearchForm />
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <h2 className="text-xl font-bold">Browse by Category</h2>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex flex-col items-center gap-2 rounded-xl bg-white p-4"
            >
              <span className={`h-8 w-8 rounded-full ${category.color}`} />
              <span className="text-sm font-bold">{category.name}</span>
            </div>
          ))}
        </div>

        <h2 id="restaurants" className="mt-8 text-xl font-bold">
          Popular Restaurants
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <article
              key={restaurant.name}
              className="flex gap-3 rounded-xl bg-white p-3"
            >
              <div className={`h-24 w-24 shrink-0 rounded-lg ${restaurant.color}`} />
              <div>
                <h3 className="font-bold">{restaurant.name}</h3>
                <p className="text-xs text-muted">{restaurant.cuisine}</p>
                <p className="mt-2 text-xs font-bold text-yellow-600">
                  ★ {restaurant.rating}
                </p>
                <p className="text-xs text-muted">{restaurant.time}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}