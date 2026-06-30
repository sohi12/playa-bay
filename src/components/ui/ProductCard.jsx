import { motion } from "framer-motion";

export default function ProductCard({ item, index }) {
  return (
    <motion.article
      className="group overflow-hidden rounded-lg border border-coffee-caramel/20 bg-white/92 shadow-card transition-colors duration-300 hover:border-coffee-caramel/70 dark:border-coffee-cream/10 dark:bg-white/6 dark:shadow-card-dark"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-roast/45 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      </div>
      <div className="p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold leading-tight text-coffee-roast dark:text-coffee-porcelain">
            {item.name}
          </h3>
          <span className="rounded-full bg-coffee-cream px-3 py-1 text-sm font-extrabold text-coffee-bean ring-1 ring-coffee-caramel/20 dark:bg-coffee-bean dark:text-coffee-cream">
            {item.price}
          </span>
        </div>
        <p className="leading-7 text-coffee-roast/70 dark:text-gray-200">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
