import { Clock, MapPin, Phone } from 'lucide-react';
import MotionSection from '../ui/MotionSection.jsx';
import PrimaryButton from '../ui/PrimaryButton.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

const details = [
  { icon: MapPin, label: 'Location', value: 'Playa Bay, Alexandria, Egypt' },
  { icon: Clock, label: 'Hours', value: 'Open daily for coffee, sea views, and sunset reservations' },
  { icon: Phone, label: 'Reservations', value: 'Reserve your table before golden hour' },
];

export default function Contact() {
  return (
    <MotionSection id="contact" className="bg-coffee-cream/58 px-4 py-24 sm:py-28 dark:bg-black/18">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contact"
            title="Reserve a table by the sea."
            description="Plan your visit for coffee, dessert, and sunset views. Send your details and the Playa Bay team will confirm availability."
          />
          <div className="grid gap-4">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-coffee-bean text-coffee-porcelain dark:bg-coffee-caramel dark:text-coffee-roast">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-coffee-caramel">{label}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          className="rounded-lg border border-coffee-caramel/20 bg-white/92 p-6 shadow-card dark:border-coffee-cream/10 dark:bg-white/6 dark:shadow-card-dark sm:p-8"
          action="mailto:reservations@playabay.example"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label htmlFor="name" className="grid gap-2 text-sm font-bold">
              Name
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                className="rounded-lg border border-coffee-caramel/25 bg-coffee-porcelain px-4 py-3 font-medium outline-none transition focus:border-coffee-bean dark:border-coffee-cream/10 dark:bg-coffee-roast"
              />
            </label>
            <label htmlFor="email" className="grid gap-2 text-sm font-bold">
              Email
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="rounded-lg border border-coffee-caramel/25 bg-coffee-porcelain px-4 py-3 font-medium outline-none transition focus:border-coffee-bean dark:border-coffee-cream/10 dark:bg-coffee-roast"
              />
            </label>
          </div>
          <label htmlFor="message" className="mt-5 grid gap-2 text-sm font-bold">
            Message
            <textarea
              id="message"
              name="message"
              rows="5"
              required
              className="resize-none rounded-lg border border-coffee-caramel/25 bg-coffee-porcelain px-4 py-3 font-medium outline-none transition focus:border-coffee-bean dark:border-coffee-cream/10 dark:bg-coffee-roast"
            />
          </label>
          <div className="mt-6">
            <PrimaryButton as="button" type="submit">
              Send Reservation Request
            </PrimaryButton>
          </div>
        </form>
      </div>
    </MotionSection>
  );
}
