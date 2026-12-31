import Logo from "./logo";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

const highlights = [
  { icon: "🍕", text: "Momo, pizza, burgers and more" },
  { icon: "⚡", text: "Order in a few clicks" },
  { icon: "🛵", text: "Follow your delivery" },
];

// Split screen: brand panel on the left, form on the right
export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-orange-400 via-brand to-brand-dark p-12 text-white lg:sticky lg:top-0 lg:flex lg:h-screen">
        {/* Decorative circles */}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-white/10" />

        <div className="relative self-start rounded-2xl bg-white p-2 shadow-lg">
          <Logo />
        </div>

        <div className="relative">
          <h2 className="max-w-md text-5xl font-extrabold leading-tight">
            Good food, right to your door.
          </h2>
          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li
                key={item.text}
                className="flex max-w-sm items-center gap-3 rounded-full bg-white/15 px-4 py-3 text-lg"
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm">QuickBite, food delivery in Nepal.</p>
      </aside>

      <section className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          {/* Shown only on small screens, where the left panel is hidden */}
          <div className="flex justify-center lg:hidden">
            <Logo />
          </div>
          <h1 className="mt-4 text-3xl font-extrabold">{title}</h1>
          <p className="mb-6 mt-1 text-muted">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
}