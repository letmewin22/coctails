import { motion } from 'framer-motion';

export function CocktailCard({ cocktail, onOpen }) {
  const { slug, name, nameEn, description, image, theme } = cocktail;

  return (
    <motion.button
      type="button"
      layoutId={`card-${slug}`}
      onClick={() => onOpen(slug)}
      className="card"
      style={{ background: theme.bg, color: theme.fg }}
      aria-label={`Open ${nameEn}`}
    >
      <motion.div layoutId={`image-${slug}`} className="card-image-wrap">
        <img src={image} alt={nameEn} className="card-image" loading="lazy" />
      </motion.div>

      <div className="card-rule" />

      <motion.h2 layoutId={`name-${slug}`} className="card-name">
        {nameEn}
      </motion.h2>
      <motion.p layoutId={`nameEn-${slug}`} className="card-name-uk">
        {name}
      </motion.p>
      <p className="card-description">{description}</p>
    </motion.button>
  );
}
