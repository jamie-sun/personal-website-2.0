import {
  useEffect,
  useId,
  useRef,
  useState,
  type AnimationEvent,
} from "react";
import styles from "./ProjectModal.module.scss";
import type { Project } from "./types";

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onRequestClose: () => void;
}


const isOutside = (el: HTMLElement, x: number, y: number) => {
  const r = el.getBoundingClientRect();
  return x < r.left || x > r.right || y < r.top || y > r.bottom;
};

const ProjectModal = ({ project, open, onRequestClose }: ProjectModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressStartedOutside = useRef(false);
  const [closing, setClosing] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setClosing(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      setClosing(true);
    }
  }, [open, project]);

  // Lock page scroll while the dialog is showing.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const handleAnimationEnd = (e: AnimationEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget || !closing) return;
    setClosing(false);
    dialogRef.current?.close(); // native close also restores focus to the opening card
  };

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.modal} ${closing ? styles.modalClosing : ""}`}
      aria-labelledby={titleId}
      onAnimationEnd={handleAnimationEnd}
      onCancel={(e) => {
        e.preventDefault();
        onRequestClose();
      }}
      onClose={() => {
        if (open) onRequestClose();
      }}
      onPointerDown={(e) => {
        pressStartedOutside.current =
          e.target === e.currentTarget && isOutside(e.currentTarget, e.clientX, e.clientY);
      }}
      onClick={(e) => {
        const endedOutside =
          e.target === e.currentTarget && isOutside(e.currentTarget, e.clientX, e.clientY);
        if (pressStartedOutside.current && endedOutside) onRequestClose();
        pressStartedOutside.current = false;
      }}
    >
      {project && (
        <>
          <button
            type="button"
            className={styles.modalClose}
            onClick={onRequestClose}
            aria-label="Close"
          >
            ✕
          </button>

          <div className={styles.modalBody}>
            <div className={styles.modalImages}>
              <div className={styles.modalDesktop}>
                <img
                  src={project.desktopImage.src}
                  width={project.desktopImage.width}
                  height={project.desktopImage.height}
                  alt={`${project.name} desktop screenshot`}
                  className={styles.projectImage}
                />
              </div>
              {project.mobileImage && (
                <div className={styles.modalMobile}>
                  <img
                    src={project.mobileImage.src}
                    width={project.mobileImage.width}
                    height={project.mobileImage.height}
                    alt={`${project.name} mobile screenshot`}
                    className={styles.projectImage}
                  />
                </div>
              )}
            </div>

            <div className={styles.modalContent}>
              <h2 id={titleId} className={styles.modalTitle}>
                {project.name}
              </h2>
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
        </>
      )}
    </dialog>
  );
};

export default ProjectModal;
