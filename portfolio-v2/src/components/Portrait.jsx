import { portraits } from '../data/portraits';

const Portrait = ({ slot, mobileSlot, alt, className = '' }) => (
  <picture className={`portrait ${className}`}>
    {portraits[mobileSlot] && <source media="(max-width: 760px)" srcSet={portraits[mobileSlot]} />}
    <img src={portraits[slot]} alt={alt} fetchPriority="high" />
  </picture>
);

export default Portrait;
