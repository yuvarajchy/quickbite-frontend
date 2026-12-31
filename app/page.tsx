import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import Navbar from "../components/Navbar";
import SearchForm from "../components/SearchForm";
import { categories, restaurants } from "../lib/data";

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero section */}
      <section className="bg-brand-light">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-4 py-20">
          <div className="flex-1">
            <h1 className="text-4xl font-bold sm:text-5xl">
              Hungry? Order your favourite
              <span className="block text-brand">food, delivered fast.</span>
            </h1>
            <p className="mt-4 text-lg text-muted">
              Browse restaurants near you and track your order live.
            </p>
            <SearchForm />
          </div>
          <span aria-hidden="true" className="hidden text-9xl md:block">
            🛵
          </span>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-3xl font-bold">Browse by Category</h2>
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex flex-col items-center gap-2 rounded-xl bg-white p-4"
            >
              <span
                aria-hidden="true"
                className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl ${category.color}`}
              >
                {category.icon}
              </span>
              <span className="text-sm font-bold">{category.name}</span>
            </div>
          ))}
        </div>

        <h2 id="restaurants" className="mt-16 text-3xl font-bold">
          Popular Restaurants
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <article
              key={restaurant.name}
              className="flex gap-3 rounded-xl bg-white p-3"
            >
              <div
                aria-hidden="true"
                className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-lg text-5xl ${restaurant.color}`}
              >
                {restaurant.icon}
              </div>
              <div>
                <h3 className="font-bold">{restaurant.name}</h3>
                <p className="text-sm text-muted">{restaurant.cuisine}</p>
                <p className="mt-2 text-sm font-bold text-yellow-600">
                  ★ {restaurant.rating}
                </p>
                <p className="text-sm text-muted">{restaurant.time}</p>
              </div>
            </article>
          ))}
        </div>
      </main>

      <HowItWorks />
      <Footer />
    </>
  );
}