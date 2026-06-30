import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { testimonials } from '../../data/menu.js';
import MotionSection from '../ui/MotionSection.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Testimonials() {
  return (
    <MotionSection id="testimonials" className="px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="Guests come for the view and stay for the mood."
          description="Playa Bay is built for coffee dates, weekend gatherings, and sunset plans that turn into lasting memories."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              className="rounded-lg border border-coffee-caramel/20 bg-white/92 p-7 shadow-card dark:border-coffee-cream/10 dark:bg-white/6 dark:shadow-card-dark"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Quote className="mb-5 text-coffee-caramel" size={28} aria-hidden="true" />
              <p className="text-lg leading-8 text-coffee-roast/76 dark:text-coffee-cream/78">
                "{testimonial.quote}"
              </p>
              <div className="mt-6 border-t border-coffee-caramel/20 pt-5 dark:border-coffee-cream/10">
                <h3 className="font-display text-xl font-bold">{testimonial.name}</h3>
                <p className="mt-1 text-sm font-semibold text-coffee-bean/70 dark:text-coffee-caramel">
                  {testimonial.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
