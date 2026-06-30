import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import logo from "../../assets/beach (2).jpeg";

const links = [
  "drinks",
  "about",
  "space",
  "testimonials",
  "contact",
];
const activeLink = "drinks";

export default function Navbar({ isDark, onToggleDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <nav
        className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 shadow-card"
        aria-label="Primary navigation"
      >
        <a
          href="#hero"
          className="flex items-center gap-3 font-display text-xl font-bold text-coffee-porcelain transition hover:text-coffee-caramel"
        >
          <span className="grid h-11 w-11 overflow-hidden rounded-full bg-coffee-caramel shadow-sm ring-2 ring-coffee-caramel/45 transition duration-300 hover:ring-coffee-porcelain/60">
            <img
              src={logo}
              alt=""
              className="h-full w-full object-cover"
              decoding="async"
            />
          </span>
          PLAYA.BAY
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              aria-current={link === activeLink ? "page" : undefined}
              className={`relative rounded-full px-2 py-1 text-sm font-extrabold capitalize tracking-wide text-coffee-porcelain transition duration-300 after:absolute after:inset-x-2 after:-bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-coffee-caramel after:transition-transform after:duration-300 hover:-translate-y-0.5 hover:text-coffee-caramel focus-visible:text-coffee-caramel ${
                link === activeLink
                  ? "text-coffee-caramel after:scale-x-100"
                  : "after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="grid h-10 w-10 place-items-center rounded-full text-coffee-porcelain transition duration-300 hover:-translate-y-0.5 hover:bg-coffee-caramel/18 hover:text-coffee-caramel"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="grid h-10 w-10 place-items-center rounded-full text-coffee-porcelain transition duration-300 hover:-translate-y-0.5 hover:bg-coffee-caramel/18 hover:text-coffee-caramel lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen ? (
        <motion.div
          className="glass-panel mx-auto mt-3 grid max-w-7xl gap-1 rounded-2xl p-3 lg:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              onClick={() => setIsOpen(false)}
              aria-current={link === activeLink ? "page" : undefined}
              className={`rounded-xl px-4 py-3 text-sm font-extrabold capitalize tracking-wide text-coffee-porcelain transition duration-300 hover:bg-coffee-caramel/14 hover:text-coffee-caramel ${
                link === activeLink
                  ? "bg-coffee-caramel/12 text-coffee-caramel"
                  : ""
              }`}
            >
              {link}
            </a>
          ))}
        </motion.div>
      ) : null}
    </header>
  );
}
