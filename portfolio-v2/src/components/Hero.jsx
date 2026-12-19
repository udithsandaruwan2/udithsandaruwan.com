import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Arrow from './Arrow';
import Portrait from './Portrait';
import { services } from '../data/profile';

const Line = ({ children, index, className = '' }) => (
  <span className="hero-line">
    <span className={className} style={{ animationDelay: `${150 + index * 90}ms` }}>{children}</span>
  </span>
);

const Hero = () => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '18%']);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.75]);

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero-image" style={{ y }}>
        <div className="fill hero-settle">
          <Portrait slot="hero" mobileSlot="hero-mobile" alt="Udith Sandaruwan in a dark suit, sitting in a teal armchair with a glass of tea" />
        </div>
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />
      <motion.div className="hero-dim" style={{ opacity: dim }} aria-hidden="true" />

      <div className="hero-body wrap">
        <div className="hero-aside">
          <ul>
            {services.map((service) => <li key={service.title}>{service.title}</li>)}
          </ul>
          <a className="hero-help" href="#services">
            <span className="underlined">How can I help?</span>
            <Arrow />
          </a>
        </div>

        <div className="hero-foot">
          <div className="hero-title">
            <p className="hero-hi">Hi there! This is</p>
            <p className="hero-name">Udith <span>Sandaruwan</span></p>
            <h1 className="display" aria-label="Software for Sri Lankan business">
              <Line index={0}>Software</Line>
              <Line index={1}>For Sri <span className="mobile-break">Lankan</span></Line>
              <Line index={2} className="accent">Business</Line>
            </h1>
          </div>
          <a className="hero-scroll" href="#intro">(Scroll down)</a>
          <div className="hero-bio">
            <p>I’m a full stack developer. I built Ticket Spot for event tickets and AnyRide for vehicle rentals.</p>
            <ul className="hero-roles">
              <li><a href="https://sebslabs.com" target="_blank" rel="noopener noreferrer">CTO, SEBS</a></li>
              <li>Visiting tutor, NIBM</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
