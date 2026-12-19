"use client";
import Image from "next/image";
import { useState, useRef, useLayoutEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { ProjectDialog } from "./Projects";

function Clip() {
  return (
    <svg className="clip" viewBox="0 0 48 110" aria-hidden="true">
      <defs>
        <linearGradient id="steel">
          <stop stopColor="#393936" />
          <stop offset=".25" stopColor="#fff" />
          <stop offset=".6" stopColor="#666" />
          <stop offset="1" stopColor="#edeae5" />
        </linearGradient>
      </defs>
      <path
        id="wire"
        d="M6 52V22a17 17 0 0 1 34 0v66a13 13 0 0 1-26 0V34a8 8 0 0 1 16 0v43"
        fill="none"
        stroke="#393936"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M6 52V22a17 17 0 0 1 34 0v66a13 13 0 0 1-26 0V34a8 8 0 0 1 16 0v43"
        fill="none"
        stroke="url(#steel)"
        strokeWidth="4"
      />
    </svg>
  );
}
const poses = [
  [0, 0, -7, 1],
  [42, 4, 8, 0.9],
  [12, 30, 10, 0.92],
  [29, 41, 5, 1.16],
];
function Stack() {
  const [top, setTop] = useState(0),
    [active, open] = useState<number>();
  const [out, send] = useState(0),
    [spread, hover] = useState(false);
  const reduced = useReducedMotion(),
    dragged = useRef(false);
  function shuffle(dir = 1) {
    if (out) return;
    if (reduced) setTop((t) => (t + 1) % 4);
    else send(dir);
  }
  return (
    <>
      <div
        className="pile"
        onMouseEnter={() => hover(true)}
        onMouseLeave={() => hover(false)}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            shuffle(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {projects.slice(0, 4).map((p, i) => {
          const rank = (i - top + 4) % 4,
            flying = rank === 0 && !!out;
          const [x, y, r, s] = poses[rank];
          return (
            <motion.div
              key={p.name}
              className="print"
              style={{ zIndex: 4 - rank }}
              initial={false}
              animate={{
                x: `${flying ? out * 108 : x + (spread ? rank * 1.6 : 0)}%`,
                y: `${flying ? -12 : y - (spread && !rank ? 4 : 0)}%`,
                rotate: flying ? out * 14 : r,
                scale: s,
              }}
              transition={{
                duration: reduced ? 0 : flying ? 0.29 : 0.4,
                ease: [0.22, 0.65, 0.3, 1],
              }}
              onAnimationComplete={() => {
                if (flying) {
                  setTop((i + 1) % 4);
                  send(0);
                }
              }}
            >
              <motion.div
                className="snapshot"
                aria-hidden="true"
                drag={!rank && !out ? "x" : false}
                dragSnapToOrigin
                dragMomentum={false}
                onPointerDown={() => (dragged.current = false)}
                onDragStart={() => (dragged.current = true)}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 28)
                    shuffle(Math.sign(info.offset.x));
                }}
                onClick={() => {
                  if (!dragged.current && !out && !rank) open(i);
                }}
              >
                <Image
                  src={p.art}
                  alt=""
                  fill
                  sizes="(max-width:767px) 58vw, 25vw"
                  draggable={false}
                  unoptimized
                />
                {!rank && <Clip />}
              </motion.div>
            </motion.div>
          );
        })}
        <button className="keyboard-open" onClick={() => open(top)}>
          Open {projects[top].name}
        </button>
        <span className="sr-only" aria-live="polite">
          {projects[top].name}
        </span>
        <button className="shuffle" onClick={() => shuffle()}>
          Shuffle projects
          <svg aria-hidden="true" viewBox="0 0 340 70">
            <path d="M24 42 3 37M32 26 17 9M51 20 47 2M78 66Q189 44 288 58M295 35l32-26-20 2m20-2-4 19" />
          </svg>
        </button>
      </div>
      {active !== undefined && (
        <ProjectDialog index={active} onClose={() => open(undefined)} />
      )}
    </>
  );
}

export default function Hero() {
  const poster = useRef<HTMLElement>(null),
    name = useRef<HTMLSpanElement>(null);
  const [menu, toggle] = useState(false);
  useLayoutEffect(() => {
    const word = name.current!,
      frame = word.parentElement!;
    const ctx = document.createElement("canvas").getContext("2d")!;
    function fit() {
      const style = getComputedStyle(word);
      ctx.font = `${style.fontSize} ${style.fontFamily}`;
      const m = ctx.measureText(word.textContent!);
      const height = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const padding = Math.max(0, -parseFloat(style.letterSpacing));
      word.style.transform = `scale(${frame.clientWidth / (word.offsetWidth + padding)},${(frame.clientHeight * 0.985) / height})`;
    }
    const resize = new ResizeObserver(fit);
    resize.observe(frame);
    resize.observe(word);
    fit();
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { duration: 0.42, ease: "power3.out" },
      });
      tl.from(".poster nav", { y: -12, opacity: 0 }, 0.1)
        .from(".poster h1 span", { yPercent: 115 }, 0.2)
        .from(".collage", { y: 35, rotation: -6, opacity: 0 }, 0.45)
        .from(".tape", { clipPath: "inset(0 100% 0 0)" }, 0.65)
        .from(
          ".snapshot img",
          { clipPath: "inset(0 0 100% 0)", opacity: 0, stagger: -0.07 },
          0.8,
        )
        .from(
          ".seal",
          { scale: 1.45, opacity: 0, duration: 0.28, ease: "back.out(1.4)" },
          1,
        )
        .from(".doodle path", { strokeDashoffset: 1 }, 1.1)
        .from(".shuffle", { opacity: 0, duration: 0.2 }, 1.3);
      gsap.utils
        .toArray<HTMLElement>("main section:not(.poster) h2, .work-card")
        .forEach((el) =>
          gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
            y: 20,
            opacity: 0.55,
            duration: 0.55,
            clearProps: "transform,opacity",
          }),
        );
      const photo = poster.current!.querySelector(".portrait");
      const move = (e: PointerEvent) => {
        if (e.pointerType === "mouse")
          gsap.to(photo, {
            x: (e.clientX / innerWidth - 0.5) * 14,
            y: (e.clientY / innerHeight - 0.5) * 12,
            rotation: e.clientX / innerWidth - 0.5,
            overwrite: true,
          });
      };
      const reset = () =>
        gsap.to(photo, { x: 0, y: 0, rotation: 0, overwrite: true });
      const root = poster.current!;
      root.addEventListener("pointermove", move);
      root.addEventListener("pointerleave", reset);
      return () => {
        root.removeEventListener("pointermove", move);
        root.removeEventListener("pointerleave", reset);
        gsap.killTweensOf(photo);
      };
    });
    return () => {
      mm.revert();
      resize.disconnect();
    };
  }, []);
  return (
    <section id="top" className="poster" ref={poster}>
      <nav
        className="flex items-center justify-between"
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            toggle(false);
            e.currentTarget.querySelector("button")?.focus();
          }
        }}
      >
        <strong>{profile.name}</strong>
        <button
          aria-expanded={menu}
          aria-controls="links"
          onClick={() => toggle(!menu)}
        >
          {menu ? "Close ×" : "Menu"}
        </button>
        <div id="links" data-open={menu} onClick={() => toggle(false)}>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact ↗</a>
        </div>
      </nav>
      <h1>
        <span ref={name}>{profile.name.toUpperCase()}</span>
      </h1>
      <div className="collage">
        <div className="portrait">
          <Image
            src="/portrait.webp"
            alt={profile.name}
            width={1680}
            height={1498}
            unoptimized
            preload
          />
          <i className="tape" />
          <i className="tape lower" />
        </div>
      </div>
      {profile.available && (
        <a className="seal" href="#contact">
          Open
          <br />
          to
          <br />
          work
        </a>
      )}
      <svg className="doodle" viewBox="0 0 200 190" aria-hidden="true">
        <path
          pathLength="1"
          d="M6 94q17-3 34-2M34 45l24 20M76 10l11 33M77 180l54-125 28 104Q115 134 61 124L189 76Q120 119 77 180"
        />
      </svg>
      <p className="intro">
        {profile.role} <br />
        based in <br />
        {profile.location.split(",")[0]}.
      </p>
      <Stack />
    </section>
  );
}
