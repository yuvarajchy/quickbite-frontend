import Logo from "./logo";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

// Split screen: brand panel on the left, form on the right
export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-brand p-12 text-white lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="self-start rounded-xl bg-white p-2">
          <Logo />
        </div>

        <div>
          <h2 className="max-w-md text-5xl font-bold leading-tight">
            Good food, right to your door.
          </h2>
          <p className="mt-5 max-w-md text-lg">
            Browse local restaurants, order in a few clicks and follow your
            delivery.
          </p>
        </div>

        <p className="text-sm">Momo, pizza, burgers, biryani and more.</p>
      </aside>

      <section className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          {/* Shown only on small screens, where the left panel is hidden */}
          <div className="flex justify-center lg:hidden">
            <Logo />
          </div>
          <h1 className="mt-4 text-3xl font-bold">{title}</h1>
          <p className="mt-1 mb-6 text-muted">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
}