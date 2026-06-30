import { motion } from 'framer-motion';
import heroImage from '../../assets/2.jpeg';
import signatureImage from '../../assets/beach (1).jpeg';
import PrimaryButton from '../ui/PrimaryButton.jsx';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden px-4 pt-28">
      <img
        src={heroImage}
        alt="Coffee served at a sunny waterfront cafe table"
        fetchPriority="high"
        decoding="async"
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(200,155,109,0.28),transparent_28rem),linear-gradient(105deg,rgba(32,18,15,0.96)_0%,rgba(62,39,35,0.78)_48%,rgba(62,39,35,0.22)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-coffee-porcelain to-transparent dark:from-coffee-roast" />
      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 pb-20 lg:grid-cols-[1.04fr_0.96fr]">
        <motion.div
          className="max-w-3xl text-coffee-porcelain"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.32em] text-coffee-caramel">
            Playa Bay Alexandria
          </p>
          <h1 className="max-w-4xl font-display text-5xl font-bold leading-[0.98] sm:text-7xl lg:text-8xl">
            Coffee.
            <br />
            Sea.
            <br />
            Sunset.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-9 text-coffee-cream/88 sm:text-xl">
            Enjoy handcrafted coffee, breathtaking sea views, and unforgettable moments.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="#drinks">Explore Menu</PrimaryButton>
            <PrimaryButton href="#contact" variant="outline">
              Reserve a Table
            </PrimaryButton>
          </div>
          <div className="mt-10 grid max-w-xl gap-3 text-sm sm:grid-cols-3">
            {[
              ['Single-origin', 'seasonal beans'],
              ['Sea view', 'front-row tables'],
              ['Sunset', 'golden hour mood'],
            ].map(([label, detail]) => (
              <div
                key={label}
                className="rounded-lg border border-white/15 bg-white/10 p-4 shadow-sm backdrop-blur-md"
              >
                <p className="font-extrabold text-coffee-porcelain">{label}</p>
                <p className="mt-1 text-coffee-cream/72">{detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.aside
          className="hidden justify-self-end lg:block"
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Signature menu preview"
        >
          <div className="w-[25rem] rounded-lg border border-white/16 bg-coffee-porcelain/12 p-4 shadow-glow backdrop-blur-xl">
            <div className="overflow-hidden rounded-md">
              <img
                src={signatureImage}
                alt="Golden beach setup at Playa Bay"
                loading="eager"
                decoding="async"
                sizes="400px"
                className="h-72 w-full object-cover"
              />
            </div>
            <div className="mt-5 flex items-end justify-between gap-5 text-coffee-porcelain">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-coffee-caramel">
                  Seaside atmosphere
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold">Meet Me by the Sea</h2>
              </div>
              <p className="rounded-full bg-coffee-caramel px-4 py-2 text-sm font-extrabold text-coffee-roast">
                Playa Bay
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
