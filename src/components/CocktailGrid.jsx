import { cocktails } from '../data/cocktails';
import { CocktailCard } from './CocktailCard';

export function CocktailGrid({ onOpen, activeSlug }) {
  return (
    <div className="grid">
      {cocktails.map((cocktail) => (
        <CocktailCard
          key={cocktail.slug}
          cocktail={cocktail}
          onOpen={onOpen}
          isActive={cocktail.slug === activeSlug}
        />
      ))}
    </div>
  );
}
