import DriftImage from '../components/DriftImage';
import Line from '../components/Line';
import Portrait from '../components/Portrait';
import Testimonials from '../components/Testimonials';
import { education, experience } from '../data/career';
import { portraits } from '../data/portraits';
import { profile } from '../data/profile';

const About = () => (
  <>
    <section className="about-head wrap">
      <div className="about-text">
        <h1 className="display" aria-label="I build it. Then I teach it.">
          <Line index={0}>I build it.</Line>
          <Line index={1}>Then I</Line>
          <Line index={2} className="accent">teach it.</Line>
        </h1>
        <div className="prose enter">
          <p>I’m Udith Sandaruwan, a full stack developer and software engineer from Sri Lanka. I’ve been building for the web since 2023, starting with WordPress stores and moving on to the platforms I make today.</p>
          <p>As CTO at SEBS I lead technology strategy and product engineering. At NIBM, where I also studied, I’m a visiting tutor in software engineering.</p>
          <p><a className="underlined" href={profile.cv} target="_blank" rel="noopener noreferrer">Read my CV</a></p>
        </div>
      </div>
      <Portrait slot="about" alt="Portrait of Udith Sandaruwan" className="about-portrait enter-image" />
    </section>

    <section className="career wrap">
      <h2 className="title" data-reveal>Experience</h2>
      <div className="rows">
        {experience.map((job) => (
          <details key={`${job.title}${job.period}`} name="experience" className="job" data-reveal>
            <summary className="row">
              <h3>{job.title}</h3>
              <span>{job.company}</span>
              <span className="row-period">{job.period}</span>
            </summary>
            <p>{job.text}</p>
          </details>
        ))}
      </div>
    </section>

    {portraits.teaching && (
      <div className="wrap">
        <DriftImage src={portraits.teaching} alt="Udith teaching at a blackboard" />
      </div>
    )}

    <section className="career wrap">
      <h2 className="title" data-reveal>Education</h2>
      <ul className="rows">
        {education.map((item) => (
          <li key={item.title} className="row" data-reveal>
            <h3>{item.title}</h3>
            <p>{item.place}</p>
            <p className="row-period">{item.period}</p>
          </li>
        ))}
      </ul>
    </section>

    <Testimonials />
  </>
);

export default About;
