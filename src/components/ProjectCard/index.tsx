import type { Project } from "../../types/project";
import Chip from "./chip";
import "./style.css";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard(props: ProjectCardProps) {
  const { project } = props;
  const goToProject = () => {
    console.log(project.link);
  };
  return (
    <>
      <div id="card">
        <div id="card-header">{project.title}</div>
        {project.techstack && (
          <div id="project-techstack">
            {project.techstack.map((item) => (
              <Chip key={item} title={item} />
            ))}
          </div>
        )}
        {project.description && (
          <div id="project-description">{project.description}</div>
        )}
        <div id="card-footer">
          <div id="project-link" onClick={goToProject}>
            Link
          </div>
        </div>
      </div>
    </>
  );
}
