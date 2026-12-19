"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects, resumeFilters, type Project } from "../data/projects";
import "./projects.css";

const filters = [{ label: "All", items: projects }, ...resumeFilters];
const number = (n: number) => String(n).padStart(2, "0");

// Paper cutouts over the four landscape prints.
const cutouts: Record<string, string> = {
  AgentMesh:
    "M200 16 225 83 296 52 260 120 329 145 255 160 267 231 209 187 167 244 162 173 90 185 142 128 82 76 166 88Z",
  "Khata Shield":
    "M200 30Q244 58 290 60Q292 183 200 232Q107 190 110 60Q155 58 200 30Z",
  LoadFlow:
    "M50 58H236V102H293L351 161V202H321A29 29 0 0 1 263 202H144A29 29 0 0 1 86 202H50Z",
  "Auto-Email-Ticket-Categorizer":
    "M64 115 330 32 251 230 192 161 292 63 165 147 161 210 137 139Z",
};

function Print({ index }: { index: number }) {
  const { name, art } = projects[index];
  const shape = cutouts[name];
  return (
    <span className="work-print" aria-hidden="true">
      {shape ? (
        <svg viewBox="0 0 400 260">
          <path d={shape} fill="#332d24" transform="translate(4 5)" />
          <clipPath id={`work-cut-${index}`}>
            <path d={shape} />
          </clipPath>
          <image
            href={art}
            width="400"
            height="260"
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#work-cut-${index})`}
          />
          <path d={shape} fill="none" stroke="#fff9e9" strokeWidth="4" />
        </svg>
      ) : (
        <span style={{ backgroundImage: `url(${art})` }} />
      )}
    </span>
  );
}

export default function Projects({ initial }: { initial?: number }) {
  const [active, setActive] = useState(initial);
  const [filter, setFilter] = useState(filters[0]);
  const reduce = useReducedMotion();
  const visible = filter.items;

  return (
    <section id="work" className="work-book" aria-labelledby="work-title">
      <div className="work-page">
        <header>
          <div>
            <span className="work-label">
              A portfolio of experiments · 01—08
            </span>
            <h2 id="work-title">
              Selected <em>Work</em>
            </h2>
          </div>
          <span className="work-label" role="status">
            {number(visible.length)} / {number(projects.length)} projects
          </span>
        </header>
        <div
          className="work-filters"
          role="group"
          aria-label="Filter projects by resume"
        >
          {filters.map((option) => (
            <button
              type="button"
              key={option.label}
              aria-pressed={option === filter}
              aria-label={`${option.label}: ${option.items.length} projects`}
              onClick={() => setFilter(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <motion.ul className="work-grid" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, position) => {
              const index = projects.indexOf(project);
              return (
                <motion.li
                  key={project.name}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.3, ease: [0.2, 0.7, 0.25, 1] }}
                >
                  <button
                    type="button"
                    className="work-card"
                    aria-label={`Open case study: ${project.name}`}
                    aria-haspopup="dialog"
                    onClick={() => setActive(position)}
                  >
                    <Print index={index} />
                    <span className="work-caption">
                      <span className="work-label">
                        Fig. {number(index + 1)} &nbsp; / &nbsp;{" "}
                        {project.domains[0]}
                      </span>
                      <strong>{project.name}</strong>
                      <span>{project.summary}</span>
                      <span className="work-hand">Read the field notes ↗</span>
                      <span className="work-open" aria-hidden="true">
                        &#8599;
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
      {active !== undefined && visible[active] && (
        <ProjectDialog
          index={active}
          items={visible}
          onClose={() => setActive(undefined)}
        />
      )}
    </section>
  );
}

export function ProjectDialog({
  index,
  onClose,
  items = projects,
}: {
  index: number;
  onClose: () => void;
  items?: Project[];
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const title = useId();
  const [current, setCurrent] = useState(index);
  const project = items[current];
  const next = (current + 1) % items.length;

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="work-case"
      aria-labelledby={title}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <article>
        <header>
          <span className="work-label">
            Field notes {number(current + 1)} / {number(items.length)}
          </span>
          <button
            type="button"
            aria-label="Close case study"
            onClick={() => ref.current?.close()}
          >
            &times;
          </button>
        </header>
        <div className="work-body">
          <span className="work-label">{project.domains.join(" / ")}</span>
          <h2 id={title} aria-live="polite">
            {project.name}
          </h2>
          <figure className="work-case-print">
            <Image
              src={project.art}
              alt={`Original editorial illustration for ${project.name}`}
              width={800}
              height={500}
              sizes="(max-width:700px) 84vw, 640px"
            />
            <figcaption className="work-label">
              Project illustration · {project.domains.join(" / ")}
            </figcaption>
          </figure>
          <p className="work-lead">{project.summary}</p>
          <h3 className="work-label">Approach</h3>
          <p>{project.approach}</p>
          <h3 className="work-label">Implementation notes</h3>
          <p>{project.detail}</p>
          <h3 className="work-label">Technologies</h3>
          <ul>
            {project.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <footer>
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            GitHub &#8599;
          </a>
          <button
            type="button"
            className="case-prev"
            aria-label={`Previous case study: ${items[(current - 1 + items.length) % items.length].name}`}
            onClick={() => {
              setCurrent((current - 1 + items.length) % items.length);
              ref.current?.scrollTo(0, 0);
              ref.current?.querySelector("button")?.focus();
            }}
          >
            &#8592; Previous
          </button>
          <button
            type="button"
            aria-label={`Next case study: ${items[next].name}`}
            onClick={() => {
              setCurrent(next);
              ref.current?.scrollTo(0, 0);
              ref.current?.querySelector("button")?.focus();
            }}
          >
            Next project &#8594;
          </button>
        </footer>
      </article>
    </dialog>
  );
}
