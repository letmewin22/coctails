import { motion } from 'framer-motion';

const morph = { type: 'spring', stiffness: 280, damping: 32 };

export function CocktailCard({ cocktail, onOpen, isActive }) {
  const { slug, name, nameEn, description, image, theme } = cocktail;

  return (
    <motion.button
      type="button"
      layoutId={`card-${slug}`}
      onClick={() => onOpen(slug)}
      className="card"
      style={{
        background: theme.bg,
        color: theme.fg,
        visibility: isActive ? 'hidden' : 'visible',
      }}
      aria-label={`Open ${nameEn}`}
      transition={morph}
    >
      <motion.div
        layoutId={`image-${slug}`}
        className="card-image-wrap"
        transition={morph}
      >
        <img src={image} alt={nameEn} className="card-image" loading="lazy" />
      </motion.div>

      <div className="card-rule" />

      <motion.h2
        layoutId={`name-${slug}`}
        className="card-name"
        transition={morph}
      >
        {nameEn}
      </motion.h2>
      <motion.p
        layoutId={`nameEn-${slug}`}
        className="card-name-uk"
        transition={morph}
      >
        {name}
      </motion.p>
      <p className="card-description">{description}</p>
    </motion.button>
  );
}
