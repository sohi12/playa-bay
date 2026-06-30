import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PrimaryButton({ href, children, variant = 'solid', as = 'a', ...props }) {
  const Component = as === 'button' ? motion.button : motion.a;
  const styles =
    variant === 'outline'
      ? 'border border-coffee-caramel/45 bg-white/55 text-coffee-roast hover:border-coffee-caramel hover:bg-coffee-cream/90 dark:border-coffee-cream/22 dark:bg-white/8 dark:text-coffee-porcelain dark:hover:bg-white/12'
      : 'bg-coffee-bean text-coffee-porcelain shadow-glow hover:bg-coffee-roast dark:bg-coffee-caramel dark:text-coffee-roast dark:hover:bg-coffee-cream';

  return (
    <Component
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-extrabold tracking-wide transition duration-300 ${styles}`}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </Component>
  );
}
