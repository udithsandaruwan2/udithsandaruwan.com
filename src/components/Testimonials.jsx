import { useState } from 'react';
import { testimonials } from '../data/career';

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const move = (step) => setIndex((index + step + testimonials.length) % testimonials.length);
  const { name, text } = testimonials[index];

  return (
    <section className="quotes" aria-label="What students say">
      <div className="wrap quotes-grid">
        <h2 className="label" data-reveal>From my students</h2>
        <div className="quotes-body" data-reveal aria-live="polite">
          <figure key={name}>
            <blockquote className={text.length > 160 ? 'is-long' : ''}>“{text}”</blockquote>
            <figcaption>{name}, computing student</figcaption>
          </figure>
        </div>
        <div className="quotes-nav">
          <button type="button" onClick={() => move(-1)}>Previous</button>
          <span>{index + 1} / {testimonials.length}</span>
          <button type="button" onClick={() => move(1)}>Next</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
