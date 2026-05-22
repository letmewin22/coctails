import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CocktailGrid } from './components/CocktailGrid';
import { CocktailPoster } from './components/CocktailPoster';
import { cocktailsBySlug } from './data/cocktails';

function readSlugFromHash() {
  const raw = window.location.hash.replace(/^#/, '');
  return raw && cocktailsBySlug[raw] ? raw : null;
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState(() =>
    typeof window !== 'undefined' ? readSlugFromHash() : null
  );

  useEffect(() => {
    const onHashChange = () => setActiveSlug(readSlugFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('poster-open', !!activeSlug);
    return () => document.body.classList.remove('poster-open');
  }, [activeSlug]);

  const openCocktail = useCallback((slug) => {
    setActiveSlug(slug);
    if (window.location.hash.replace(/^#/, '') !== slug) {
      window.history.pushState(null, '', `#${slug}`);
    }
  }, []);

  const closeCocktail = useCallback(() => {
    setActiveSlug(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const activeCocktail = activeSlug ? cocktailsBySlug[activeSlug] : null;

  return (
    <div className="app">
      <header className="app-header">
        <p className="app-subtitle">Leo's · Home Bar</p>
        <h1 className="app-title">Cocktails</h1>
        <p className="app-subtitle-uk">Коктейльна карта</p>
        <div className="app-divider" />
      </header>

      <CocktailGrid onOpen={openCocktail} activeSlug={activeSlug} />

      <AnimatePresence>
        {activeCocktail && (
          <CocktailPoster
            key={activeCocktail.slug}
            cocktail={activeCocktail}
            onClose={closeCocktail}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
