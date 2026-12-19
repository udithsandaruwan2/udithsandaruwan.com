import Arrow from './Arrow';

const ProjectLinks = ({ project }) => (
  <p className="project-links">
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title}`}>
        <span className="underlined">Visit site</span> <Arrow />
      </a>
    )}
    {project.github && (
      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} code on GitHub`}>
        <span className="underlined">View code</span> <Arrow />
      </a>
    )}
  </p>
);

export default ProjectLinks;
