import { motion } from "framer-motion";
import { spacePhotos } from "../../data/menu.js";
import MotionSection from "../ui/MotionSection.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

export default function Gallery() {
  return (
    <MotionSection
      id="space"
      className="bg-coffee-roast px-4 py-24 text-coffee-porcelain sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Space"
          title="Sea air, warm tables, and golden-hour coffee."
          description="Real moments from Playa Bay, where the cafe atmosphere is shaped by the beach, the light, and the people around the table."
          tone="light"
        />
        <div className="grid auto-rows-[230px] gap-4 sm:grid-cols-2 md:auto-rows-[290px] lg:grid-cols-4">
          {spacePhotos.map((item, index) => (
            <motion.figure
              key={item.title}
              className={`group relative overflow-hidden rounded-lg ring-1 ring-white/10 ${index === 0 || index === 4 ? "sm:col-span-2" : ""} ${index === 4 ? "lg:row-span-2" : ""}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                sizes={
                  index === 0 || index === 4
                    ? "(min-width: 768px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                }
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 pt-12 bottom-0 from-black/78 to-transparent  font-display text-2xl font-bold">
                {item.title}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
