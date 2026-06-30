import { desserts } from '../../data/menu.js';
import MotionSection from '../ui/MotionSection.jsx';
import ProductCard from '../ui/ProductCard.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Desserts() {
  return (
    <MotionSection id="desserts" className="bg-coffee-cream/58 px-4 py-24 sm:py-28 dark:bg-black/18">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Desserts"
          title="Baked in-house for the first coffee rush."
          description="The pastry case changes with the season, but expect laminated dough, espresso-forward desserts, and just enough salt to keep each bite balanced."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {desserts.map((dessert, index) => (
            <ProductCard key={dessert.name} item={dessert} index={index} />
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
