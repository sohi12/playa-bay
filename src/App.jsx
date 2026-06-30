import About from "./components/sections/About.jsx";
import Contact from "./components/sections/Contact.jsx";
import FeaturedDrinks from "./components/sections/FeaturedDrinks.jsx";
import Footer from "./components/sections/Footer.jsx";
import Gallery from "./components/sections/Gallery.jsx";
import Hero from "./components/sections/Hero.jsx";
import Navbar from "./components/sections/Navbar.jsx";
import Testimonials from "./components/sections/Testimonials.jsx";
import { useDarkMode } from "./hooks/useDarkMode.js";

export default function App() {
  const { isDark, toggleDarkMode } = useDarkMode();

  return (
    <div className="min-h-screen overflow-hidden bg-coffee-porcelain text-coffee-roast transition-colors duration-500 dark:bg-coffee-roast dark:text-coffee-porcelain">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar isDark={isDark} onToggleDarkMode={toggleDarkMode} />
      <main id="main-content">
        <Hero />
        <FeaturedDrinks />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
