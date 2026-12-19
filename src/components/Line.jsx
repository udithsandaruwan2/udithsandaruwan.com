// One headline line that rises into place from behind a mask.
const Line = ({ children, index, className = '' }) => (
  <span className="line">
    <span className={className} style={{ animationDelay: `${150 + index * 90}ms` }}>{children}</span>
  </span>
);

export default Line;
