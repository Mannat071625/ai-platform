import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureGrid from "./components/FeatureGrid";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg)] relative">

      <Navbar />

      <main>

        <Hero />

        <FeatureGrid />
        <Pricing />

        

        <Testimonials />

        <Contact />

      </main>

      <Footer />

    </div>
  );
}

export default App;