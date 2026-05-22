import { useEffect } from 'react';
import { motion } from 'framer-motion';

export function CocktailPoster({ cocktail, onClose }) {
  const { slug, name, nameEn, description, ingredients, image, theme } = cocktail;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const contentVariants = {
    hidden: { opacity: 0, y: 18 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.18 + i * 0.06, duration: 0.45, ease: [0.2, 0.7, 0.2, 1] },
    }),
  };

  return (
    <>
      <motion.div
        className="poster-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.div
        layoutId={`card-${slug}`}
        className="poster"
        style={{ background: theme.bg, color: theme.fg }}
        transition={{ type: 'spring', stiffness: 260, damping: 32 }}
      >
        <button
          type="button"
          className="poster-close"
          onClick={onClose}
          aria-label="Закрити"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="poster-inner">
          <motion.div layoutId={`image-${slug}`} className="poster-image-wrap">
            <img src={image} alt={nameEn} className="poster-image" />
          </motion.div>

          <div className="poster-content">
            <motion.h1 layoutId={`name-${slug}`} className="poster-name">
              {nameEn}
            </motion.h1>
            <motion.p layoutId={`nameEn-${slug}`} className="poster-name-uk">
              {name}
            </motion.p>

            <motion.div
              className="poster-rule"
              custom={0}
              variants={contentVariants}
              initial="hidden"
              animate="show"
            />

            <div className="poster-columns">
              <motion.section
                className="poster-col poster-col-left"
                custom={1}
                variants={contentVariants}
                initial="hidden"
                animate="show"
              >
                <p className="poster-col-label">Ingredients</p>
                <ul className="poster-ingredients">
                  {ingredients.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </motion.section>

              <div className="poster-col-divider" aria-hidden="true" />

              <motion.section
                className="poster-col poster-col-right"
                custom={2}
                variants={contentVariants}
                initial="hidden"
                animate="show"
              >
                <p className="poster-col-label">Notes</p>
                <p className="poster-description">{description}</p>
              </motion.section>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
