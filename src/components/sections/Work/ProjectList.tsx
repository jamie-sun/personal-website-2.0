import { useState } from "react";
import styles from "./Work.module.scss";
import ProjectModal from "./ProjectModal";
import type { Project } from "./types";

const ProjectList = ({ projects }: { projects: Project[] }) => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setSelected(null);
      setClosing(false);
    }, 200);
  };

  return (
    <>
      <div className={styles.projectGrid}>
        {projects.map((project) => (
          <div
            key={project.name}
            className={styles.projectItem}
            onClick={() => {
              setClosing(false);
              setSelected(project);
            }}
          >
            <img
              src={project.desktopImage.src}
              width={project.desktopImage.width}
              height={project.desktopImage.height}
              alt={project.name}
              loading="lazy"
              decoding="async"
              className={styles.projectImage}
            />
          </div>
        ))}
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={handleClose} isClosing={closing} />
      )}
    </>
  );
};

export default ProjectList;
