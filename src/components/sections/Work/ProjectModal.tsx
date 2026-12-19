import { useEffect, type CSSProperties } from "react";
import styles from "./ProjectModal.module.scss";
import type { Project } from "./types";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  isClosing: boolean;
}

// Equivalent of next/image's `fill` layout
const fill: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
};

const ProjectModal = ({ project, onClose, isClosing }: ProjectModalProps) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      className={`${styles.modalOverlay} ${isClosing ? styles.modalOverlayClosing : ""}`}
      onClick={onClose}
    >
      <div
        className={`${styles.modal} ${isClosing ? styles.modalClosing : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.modalClose} onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className={styles.modalImages}>
          <div className={styles.modalDesktop}>
            <img
              src={project.desktopImage.src}
              alt={project.name}
              style={fill}
              className={styles.projectImage}
            />
          </div>
          {project.mobileImage && (
            <div className={styles.modalMobile}>
              <img
                src={project.mobileImage.src}
                alt={`${project.name} mobile`}
                style={fill}
                className={styles.projectImage}
              />
            </div>
          )}
        </div>

        <div className={styles.modalContent}>
          <h2 className={styles.modalTitle}>{project.name}</h2>
          <div className={styles.modalTech}>
            {project.tech.map((t) => (
              <span key={t} className={styles.badge}>
                {t}
              </span>
            ))}
          </div>
          <ul className={styles.modalDescription}>
            {project.description.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.modalLink}
            >
              view site
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
