import { useState } from 'react';
import ProjectLinks from '../components/ProjectLinks';
import { projects } from '../data/projects';

const Projects = () => {
  const [active, setActive] = useState(projects[0]);

  return (
    <>
      <section className="page-head wrap">
        <h1 className="display">All <span className="accent">projects</span></h1>
        <p className="lede">Live platforms, open source and university work.</p>
      </section>

      <section className="index wrap">
        <ul className="index-list">
          {projects.map((project) => (
            <li
              key={project.id}
              className={project.id === active.id ? 'is-active' : ''}
              onMouseEnter={() => setActive(project)}
              onFocus={() => setActive(project)}
            >
              {project.preview && (
                <img className="index-inline" src={project.preview} alt="" width="1280" height="800" loading="lazy" />
              )}
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <p className="tech">{project.technologies.join(', ')}</p>
              <ProjectLinks project={project} />
            </li>
          ))}
        </ul>
        <div className="index-preview" aria-hidden="true">
          {active.preview ? <img src={active.preview} alt="" /> : <span>{active.title}</span>}
        </div>
      </section>
    </>
  );
};

export default Projects;
