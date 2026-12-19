import { Link } from 'react-router-dom';
import Arrow from '../components/Arrow';
import Hero from '../components/Hero';
import ProjectLinks from '../components/ProjectLinks';
import Statement from '../components/Statement';
import Testimonials from '../components/Testimonials';
import { experience } from '../data/career';
import { portraits } from '../data/portraits';
import { services } from '../data/profile';
import { featuredProjects } from '../data/projects';

const Home = () => (
  <>
    <Hero />

    <section className="intro wrap" id="intro">
      <Statement text="I build web platforms for Sri Lankan businesses, from event tickets to vehicle rentals. Then I go to class and teach the next developers how it’s done." />
      <Link className="underlined" to="/about">More about me</Link>
    </section>

    <section className="work wrap" id="work">
      <div className="section-head">
        <h2 className="title">Selected work</h2>
        <Link to="/projects"><span className="underlined">All projects</span> <Arrow /></Link>
      </div>
      <div className="work-grid">
        {featuredProjects.map((project) => (
          <article key={project.id} className="work-item">
            <div className="work-shot">
              <img src={project.preview} alt={`${project.title} home page`} width="1280" height="800" loading="lazy" />
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="tech">{project.technologies.join(', ')}</p>
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
    </section>

    <section className="services wrap" id="services">
      <h2 className="title">How I can help</h2>
      <div className="services-body">
        {portraits.desk && <img className="wide-shot" src={portraits.desk} alt="Udith working at a desk at night" loading="lazy" />}
        <ul>
          {services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="now wrap">
      <h2 className="title">Right now</h2>
      <ul className="rows">
        {experience.filter((job) => job.current).map((job) => (
          <li key={job.title} className="row">
            <h3>{job.title}</h3>
            <p>{job.website ? <a className="underlined" href={job.website} target="_blank" rel="noopener noreferrer">{job.company}</a> : job.company}</p>
            <p className="row-period">{job.period}</p>
          </li>
        ))}
      </ul>
    </section>

    <Testimonials />
  </>
);

export default Home;
