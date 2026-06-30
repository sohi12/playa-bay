import { signatureDrinks } from '../../data/menu.js';
import MotionSection from '../ui/MotionSection.jsx';
import ProductCard from '../ui/ProductCard.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function FeaturedDrinks() {
  return (
    <MotionSection id="drinks" className="px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Signature Drinks"
          title="Beachside favorites served cold, creamy, and polished."
          description="A focused Playa Bay menu built for sunny afternoons, sea views, and coffee that feels as good as the setting."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {signatureDrinks.map((drink, index) => (
            <ProductCard key={drink.name} item={drink} index={index} />
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
