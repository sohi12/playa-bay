import { Bean, Flame, Leaf } from 'lucide-react';
import aboutImage from '../../assets/6.jpeg';
import MotionSection from '../ui/MotionSection.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

const values = [
  { icon: Bean, title: 'Handcrafted coffee', text: 'Classic espresso drinks, iced signatures, and sweet coastal favorites prepared with care.' },
  { icon: Flame, title: 'Golden-hour setting', text: 'A seaside atmosphere made for sunset plans, relaxed conversations, and memorable photos.' },
  { icon: Leaf, title: 'Easy hospitality', text: 'Comfortable tables, friendly service, and a menu that works for groups, dates, and slow afternoons.' },
];

export default function About() {
  return (
    <MotionSection id="about" className="px-4 py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="overflow-hidden rounded-lg shadow-glow ring-1 ring-coffee-caramel/20">
          <img
            src={aboutImage}
            alt="Guest enjoying coffee at a sunny cafe table"
            loading="lazy"
            decoding="async"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-full min-h-[420px] w-full object-cover"
          />
        </div>
        <div>
          <SectionHeading
            align="left"
            eyebrow="About"
            title="A seaside coffee spot made for Alexandria sunsets."
            description="Playa Bay brings handcrafted coffee, beachside seating, and a warm social atmosphere together in one relaxed destination by the sea."
          />
          <div className="grid gap-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex gap-4 rounded-lg border border-coffee-caramel/20 bg-white/78 p-5 shadow-sm transition hover:-translate-y-1 hover:border-coffee-caramel/55 dark:border-coffee-cream/10 dark:bg-white/6"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coffee-bean text-coffee-porcelain dark:bg-coffee-caramel dark:text-coffee-roast">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{title}</h3>
                  <p className="mt-1 leading-7 text-coffee-roast/68 dark:text-coffee-cream/70">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
