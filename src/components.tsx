import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { profile, type Locale, type Project } from "./data";
import { translations } from "./i18n";

export function FadeIn({
  children,
  delay = 0,
  x = 0,
  y = 30,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0, margin: "50px" }}
      transition={{ delay, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [position, setPosition] = useState({ x: 0, y: 0, active: false });
  useEffect(() => {
    if (reduced || !matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    const reset = () => setPosition({ x: 0, y: 0, active: false });
    const move = (e: PointerEvent) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const active =
        Math.abs(x) < rect.width / 2 + 150 &&
        Math.abs(y) < rect.height / 2 + 150;
      setPosition({ x: active ? x / 3 : 0, y: active ? y / 3 : 0, active });
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, [reduced]);
  return (
    <div
      ref={ref}
      className="magnet"
      style={{
        transform: `translate3d(${position.x}px,${position.y}px,0)`,
        transition: position.active
          ? "transform .3s ease-out"
          : "transform .6s ease-in-out",
      }}
    >
      {children}
    </div>
  );
}

export function ContactButton({ children }: { children: ReactNode }) {
  return (
    <a className="button button-gradient" href={`mailto:${profile.email}`}>
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

function Character({
  char,
  index,
  length,
  progress,
}: {
  char: string;
  index: number;
  length: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(
    progress,
    [index / length, (index + 1) / length],
    [0.2, 1],
  );
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}
export function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start .8", "end .2"],
  });
  const reduced = useReducedMotion();
  let index = 0;
  return (
    <p ref={ref} className="about-copy" aria-label={text}>
      {reduced ? (
        text
      ) : (
        <span aria-hidden="true">
          {text.split(" ").map((word, wi) => (
            <span className="word" key={wi}>
              {[...word].map((char) => {
                const i = index++;
                return (
                  <Character
                    key={i}
                    char={char}
                    index={i}
                    length={text.length}
                    progress={scrollYProgress}
                  />
                );
              })}
              <Character
                char={"\u00a0"}
                index={index++}
                length={text.length}
                progress={scrollYProgress}
              />
            </span>
          ))}
        </span>
      )}
    </p>
  );
}

export function ProjectCard({
  project,
  index,
  locale,
  progress,
}: {
  project: Project;
  index: number;
  locale: Locale;
  progress: MotionValue<number>;
}) {
  const t = translations[locale];
  const reduced = useReducedMotion();
  const scale = useTransform(
    progress,
    [index / 3, 1],
    [1, 1 - (2 - index) * 0.03],
  );
  return (
    <div
      className="project-stage"
      style={{ top: `calc(64px + ${index * 28}px)` }}
    >
      <motion.article
        className={`project-card project-${index}`}
        style={{ scale: reduced ? 1 : scale }}
      >
        <div className="project-top">
          <span className="project-number">{project.id}</span>
          <div className="project-title">
            <span className="eyebrow">{project.role[locale]}</span>
            <h3>{project.title[locale]}</h3>
          </div>
          <div className="project-actions">
            {project.demoUrl ? (
              <a
                className="button button-outline"
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                {t.demo}
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span
                className="button button-outline unavailable"
                aria-disabled="true"
              >
                {t.coming}
                <ArrowUpRight size={16} />
              </span>
            )}
            {project.repositoryUrl ? (
              <a
                className="icon-button"
                aria-label={`${t.repository}: ${project.title[locale]}`}
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={20} />
              </a>
            ) : (
              <span
                className="icon-button unavailable"
                aria-label={`${t.repository}: ${t.coming}`}
                aria-disabled="true"
              >
                <Github size={20} />
              </span>
            )}
          </div>
        </div>
        <div className="project-meta">
          <p>{project.description[locale]}</p>
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
        <div className="project-images">
          <div className="project-images-left">
            {project.images.slice(0, 2).map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${project.title[locale]} — ${t.placeholder} ${i + 1}`}
                loading="lazy"
                width="600"
                height="360"
              />
            ))}
          </div>
          <img
            className="project-main-image"
            src={project.images[2]}
            alt={`${project.title[locale]} — ${t.placeholder} 3`}
            loading="lazy"
            width="900"
            height="850"
          />
        </div>
        <div className="project-caption">
          <span className="status-dot" />
          {project.isPlaceholder ? t.placeholder : project.role[locale]}
          <span>{project.id} / 03</span>
        </div>
      </motion.article>
    </div>
  );
}
