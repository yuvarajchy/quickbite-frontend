import SearchForm from "./SearchForm";

// Top section of the landing page
export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-light via-white to-brand-light">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-10 px-4 py-24">
        <div className="flex-1">
          <p className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-brand shadow-sm">
            🔥 Food delivery in Nepal
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">
            Hungry? Order your favourite
            <span className="block text-brand">food, delivered fast.</span>
          </h1>
          <p className="mt-5 text-lg text-muted">
            Browse restaurants near you and track your order live.
          </p>
          <SearchForm />
        </div>

        <div
          aria-hidden="true"
          className="relative hidden h-72 w-72 items-center justify-center rounded-full bg-brand shadow-2xl md:flex"
        >
          <span className="text-9xl">🛵</span>
          <span className="absolute -top-2 right-4 rounded-full bg-white p-3 text-4xl shadow-lg">🍕</span>
          <span className="absolute bottom-6 -left-6 rounded-full bg-white p-3 text-4xl shadow-lg">🥟</span>
          <span className="absolute -bottom-3 right-10 rounded-full bg-white p-3 text-4xl shadow-lg">🍔</span>
        </div>
      </div>
    </section>
  );
}