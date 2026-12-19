import { portraits } from '../data/portraits';

// Shows the portrait saved for a slot, or a lit stand-in made from the existing cutout photo.
const Portrait = ({ slot, mobileSlot, alt, className = '', eager = false }) => {
  const src = portraits[slot];

  if (src) {
    return (
      <picture className={`portrait ${className}`}>
        {portraits[mobileSlot] && <source media="(max-width: 760px)" srcSet={portraits[mobileSlot]} />}
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
      </picture>
    );
  }

  return (
    <div className={`portrait standin ${className}`}>
      <div className="standin-figure">
        <img src="/standin.webp" alt={alt} width="786" height="1292" />
        <span className="standin-light" aria-hidden="true" />
      </div>
    </div>
  );
};

export default Portrait;
