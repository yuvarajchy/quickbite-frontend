import Categories from "../components/Categories";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Navbar from "../components/Navbar";
import Restaurants from "../components/Restaurants";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <main className="mx-auto max-w-5xl px-4 py-16">
        <Categories />
        <Restaurants />
      </main>
      <HowItWorks />
      <Footer />
    </>
  );
}