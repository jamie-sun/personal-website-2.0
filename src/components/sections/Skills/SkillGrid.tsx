import { useEffect, useRef, useState } from "react";
import styles from "./Skills.module.scss";
import type { Skill } from "./types";

const SWAP_INTERVAL_MS = 1000;
const MOBILE_QUERY = "(max-width: 767px)";

const randomIndex = (length: number) => Math.floor(Math.random() * length);

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface Props {
  skills: Skill[];
  visibleCount: number;
  mobileVisibleCount: number;
}

type Animation = { slot: number; phase: "leaving" | "entering" };

const SkillGrid = ({ skills, visibleCount, mobileVisibleCount }: Props) => {
  const [shown, setShown] = useState(() =>
    Array.from({ length: Math.min(visibleCount, skills.length) }, (_, i) => i),
  );
  const [animation, setAnimation] = useState<Animation | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef(shown);
  const hiddenRef = useRef<number[]>([]);

  useEffect(() => {
    const order = shuffle(skills.map((_, i) => i));
    shownRef.current = order.slice(0, visibleCount);
    hiddenRef.current = order.slice(visibleCount);
    setShown(shownRef.current);

    const grid = gridRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!grid || hiddenRef.current.length === 0 || reduceMotion) return;

    const mobile = window.matchMedia(MOBILE_QUERY);
    let lastSlot = -1;

    const tick = () => {
      if (document.hidden) return;
      const slotCount = mobile.matches
        ? Math.min(mobileVisibleCount, shownRef.current.length)
        : shownRef.current.length;
      let slot = randomIndex(slotCount);
      if (slot === lastSlot && slotCount > 1) slot = (slot + 1) % slotCount;
      lastSlot = slot;
      setAnimation({ slot, phase: "leaving" });
    };

    let interval: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(interval);
      if (entry.isIntersecting) interval = window.setInterval(tick, SWAP_INTERVAL_MS);
    });
    observer.observe(grid);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, [skills, visibleCount, mobileVisibleCount]);

  const swapIn = (slot: number) => {
    const hidden = hiddenRef.current;
    const [incoming] = hidden.splice(randomIndex(hidden.length), 1);
    hidden.push(shownRef.current[slot]);
    shownRef.current = shownRef.current.map((skill, i) => (i === slot ? incoming : skill));
    setShown(shownRef.current);
    setAnimation({ slot, phase: "entering" });
  };

  return (
    <div ref={gridRef} className={styles.skills}>
      {shown.map((skillIndex, slot) => {
        const { name, iconSrc, iconSrcSet } = skills[skillIndex];
        const phase = animation?.slot === slot ? animation.phase : null;
        return (
          <div
            key={name}
            className={[
              styles.skill,
              slot >= mobileVisibleCount && styles.desktopOnly,
              phase && styles[phase],
            ]
              .filter(Boolean)
              .join(" ")}
            onAnimationEnd={phase === "leaving" ? () => swapIn(slot) : undefined}
          >
            <img
              src={iconSrc}
              srcSet={iconSrcSet}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.icon}
            />
            <span>{name}</span>
          </div>
        );
      })}
    </div>
  );
};

export default SkillGrid;
