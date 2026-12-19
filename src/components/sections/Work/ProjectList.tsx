import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Work.module.scss";
import ProjectModal from "./ProjectModal";
import type { Project } from "./types";

const HASH_PREFIX = "#projects/";

const ProjectList = ({ projects }: { projects: Project[] }) => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  const pushedEntry = useRef(false);

  const projectFromHash = useCallback(() => {
    const { hash } = window.location;
    if (!hash.startsWith(HASH_PREFIX)) return null;
    const slug = decodeURIComponent(hash.slice(HASH_PREFIX.length));
    return projects.find((p) => p.slug === slug) ?? null;
  }, [projects]);

  // The URL is the source of truth
  useEffect(() => {
    const sync = () => {
      const project = projectFromHash();
      if (project) {
        setSelected(project);
        setOpen(true);
      } else {
        pushedEntry.current = false;
        setOpen(false);
      }
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [projectFromHash]);

  const openProject = (project: Project) => {
    history.pushState(null, "", `${HASH_PREFIX}${project.slug}`);
    pushedEntry.current = true;
    setSelected(project);
    setOpen(true);
  };

  const closeProject = () => {
    if (pushedEntry.current) {
      history.back(); // popstate closes the dialog
    } else {
      history.replaceState(null, "", `${location.pathname}${location.search}`);
      setOpen(false);
    }
  };

  return (
    <>
      <div className={styles.projectGrid}>
        {projects.map((project) => (
          <button
            key={project.slug}
            type="button"
            className={styles.projectItem}
            aria-label={`View ${project.name}`}
            aria-haspopup="dialog"
            onClick={() => openProject(project)}
          >
            <img
              src={project.desktopImage.src}
              width={project.desktopImage.width}
              height={project.desktopImage.height}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.projectImage}
            />
          </button>
        ))}
      </div>

      <ProjectModal project={selected} open={open} onRequestClose={closeProject} />
    </>
  );
};

export default ProjectList;
