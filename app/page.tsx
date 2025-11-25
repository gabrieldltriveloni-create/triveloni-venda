import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Benefits from "@/components/Benefits";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="page">
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <Benefits />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
