const steps = [
  { title: "Choose a restaurant", text: "Browse menus and prices from places near you." },
  { title: "Place your order", text: "Add food to your cart and confirm your address." },
  { title: "Track your delivery", text: "Follow your order from the kitchen to your door." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-3xl font-bold">Order in three steps</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title}>
              <p className="text-5xl font-bold text-brand">{index + 1}</p>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}