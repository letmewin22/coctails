import { useEffect } from 'react';
import { motion } from 'framer-motion';

const morph = { type: 'spring', stiffness: 280, damping: 32 };

const contentIn = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.25, duration: 0.35, ease: [0.2, 0.7, 0.2, 1] },
  },
  exit: {
    opacity: 0,
    y: 6,
    transition: { duration: 0.15, ease: [0.4, 0, 1, 1] },
  },
};

export function CocktailPoster({ cocktail, onClose }) {
  const { slug, name, nameEn, description, ingredients, image, theme } = cocktail;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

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
        transition={morph}
      >
        <motion.button
          type="button"
          className="poster-close"
          onClick={onClose}
          aria-label="Закрити"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </motion.button>

        <div className="poster-inner">
          <motion.div
            layoutId={`image-${slug}`}
            className="poster-image-wrap"
            transition={morph}
          >
            <img src={image} alt={nameEn} className="poster-image" />
          </motion.div>

          <div className="poster-content">
            <motion.h1
              layoutId={`name-${slug}`}
              className="poster-name"
              transition={morph}
            >
              {nameEn}
            </motion.h1>
            <motion.p
              layoutId={`nameEn-${slug}`}
              className="poster-name-uk"
              transition={morph}
            >
              {name}
            </motion.p>

            <motion.div
              className="poster-rule"
              variants={contentIn}
              initial="hidden"
              animate="show"
              exit="exit"
            />

            <motion.div
              className="poster-columns"
              variants={contentIn}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <section className="poster-col poster-col-left">
                <p className="poster-col-label">Ingredients</p>
                <ul className="poster-ingredients">
                  {ingredients.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>

              <div className="poster-col-divider" aria-hidden="true" />

              <section className="poster-col poster-col-right">
                <p className="poster-col-label">Notes</p>
                <p className="poster-description">{description}</p>
              </section>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
