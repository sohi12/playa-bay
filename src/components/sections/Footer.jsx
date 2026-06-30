import { Instagram, Mail, MapPin } from "lucide-react";
import logo from "../../assets/beach (2).jpeg";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-coffee-roast px-4 py-12 text-coffee-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#hero"
            className="flex items-center gap-3 font-display text-2xl font-bold text-coffee-porcelain"
          >
            <span className="grid h-11 w-11 overflow-hidden rounded-full bg-coffee-caramel ring-2 ring-coffee-caramel/40">
              <img
                src={logo}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </span>
            PLAYA.BAY
          </a>
          <p className="mt-3 max-w-md leading-7 text-coffee-cream/70">
            Handcrafted coffee, seaside tables, and sunset moments in
            Alexandria.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {[
            {
              icon: Instagram,
              label: "Instagram",
              href: "https://www.instagram.com/playa.bay?igsh=MWtrYW96ZDFjM3U0cw==",
            },
            {
              icon: Mail,
              label: "Email",
              href: "mailto:reservations@playabay.example",
            },
            {
              icon: MapPin,
              label: "Map",
              href: "https://maps.app.goo.gl/VJHZtXWcaepNs3dq6?g_st=ic",
            },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="grid h-11 w-11 place-items-center rounded-full border border-coffee-cream/15 transition hover:-translate-y-1 hover:border-coffee-caramel hover:bg-coffee-caramel hover:text-coffee-roast"
              aria-label={label}
            >
              <Icon size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-coffee-cream/10 pt-6 text-sm text-coffee-cream/60">
        Copyright {year} Playa Bay Alexandria. Coffee, sea, sunset.
      </div>
    </footer>
  );
}
