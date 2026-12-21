"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import "./chapters.css";

const drawings = {
  Code: (
    <>
      <rect x="10" y="10" width="76" height="53" rx="6" />
      <path fill="#fff7dd" d="M17 18h62v37H17zM5 63h86l-6 8H12z" />
      <path d="m35 29-9 8 9 7m25-15 9 8-9 7M52 26l-8 22" />
    </>
  ),
  Backend: (
    <>
      {[8, 31, 54].map((y) => (
        <g key={y} transform={`translate(14 ${y})`}>
          <rect width="68" height="19" rx="5" />
          <circle fill="white" cx="11" cy="10" r="4" />
          <path d="M42 7h17m-17 5h12" />
        </g>
      ))}
    </>
  ),
  Data: (
    <>
      <path d="M16 18v42c0 17 64 17 64 0V18Z" />
      <ellipse fill="#fff7dd" cx="48" cy="18" rx="32" ry="12" />
      <path
        fill="none"
        d="M16 32c0 17 64 17 64 0M16 46c0 17 64 17 64 0M28 36v2m0 13v2"
      />
    </>
  ),
  "AI / ML": (
    <>
      <path d="M48 26V12M8 39h80v15H8z" />
      <circle cx="48" cy="10" r="6" />
      <rect x="15" y="23" width="66" height="46" rx="13" />
      <rect fill="#fff7dd" x="24" y="32" width="48" height="23" rx="10" />
      <path d="M37 41v6m22-6v6m-17 15h12" />
    </>
  ),
  Vision: (
    <>
      <path d="M5 40Q47-15 91 40Q48 95 5 40Z" fill="#fff7dd" />
      <circle cx="48" cy="40" r="21" />
      <circle cx="48" cy="40" r="10" fill="currentColor" />
      <circle cx="54" cy="34" r="5" fill="white" stroke="none" />
      <path d="m15 20-5-6m71 6 5-6M48 10V4m0 66v6" />
    </>
  ),
  Messaging: (
    <>
      <path d="M9 9h65v39H35L17 61l4-13H9z" />
      <path fill="#fff7dd" d="M39 31h49v31H78l3 11-16-11H39z" />
      <path d="M21 21h35m-5 25h2m9 0h2m9 0h2" />
    </>
  ),
  Tooling: (
    <>
      <path d="M10 30h76v40H10zM33 28V14h30v14h-7v-7H40v7z" />
      <path fill="#fff7dd" d="M6 28h84v20H6z" />
      <path d="M21 42h10v15H21zm44 0h10v15H65z" />
    </>
  ),
  Post: (
    <>
      <circle cx="65" cy="26" r="17" />
      <path fill="#96af88" d="M2 68 32 23l24 31 14-14 24 28Z" />
      <path fill="#fff7dd" d="m21 39 11-16 12 16-10-3-6 6z" />
      <path d="m4 13 8 4 9-6" />
    </>
  ),
};

function Sketch({ kind }: { kind: keyof typeof drawings }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 80"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {drawings[kind]}
    </svg>
  );
}

export function About() {
  const [turned, setTurned] = useState(false);
  return (
    <section id="about" className="ch ch-about" aria-label="About me">
      <div className="ch-book">
        <div className="ch-leaf">
          <div id="interests" className="ch-paper" aria-hidden={!turned}>
            <small>Things you won’t find on my résumé</small>
            <h2>Off the clock<span>.</span></h2>
            {profile.interests.map((item, i) => (
              <p className="ch-interest" key={item}>
                <span aria-hidden="true">{["அ", "</>", "+"][i]}</span>
                {item}
              </p>
            ))}
          </div>
          <div className="ch-paper ch-front" aria-hidden={turned}>
            <small>A little about me</small>
            <h2>
              Hi, I’m
              <br />
              {profile.name.split(" ")[0]}
              <span>.</span>
            </h2>
            <p>
              I’m an <mark>{profile.role}</mark> and B.Tech student in{" "}
              {profile.location.split(",")[0]}.
            </p>
            <p>
              I build backends that help AI agents work together, find answers
              in research papers and track crowd movement in real time.
            </p>
          </div>
          <button aria-expanded={turned} aria-controls="interests" onClick={() => setTurned(!turned)}>
            {turned ? "← Back to bio" : "My interests →"}
          </button>
        </div>
        <figure>
          <div className="ch-print">
            <Image src="/about.webp" alt={profile.name} width={600} height={800}
              sizes="(max-width: 700px) 60vw, 320px" />
            <svg aria-hidden="true" viewBox="0 0 38 100">
              <defs><linearGradient id="journal-steel" x2="1" y2="0.1">
                <stop stopColor="#514f49"/><stop offset=".32" stopColor="white"/>
                <stop offset=".64" stopColor="#76736d"/><stop offset="1" stopColor="#ecebe4"/>
              </linearGradient></defs>
              <path d="M4 31V20a15 15 0 0 1 30 0v63a11 11 0 0 1-22 0V31a7 7 0 0 1 14 0v40" stroke="url(#journal-steel)" strokeWidth="4" strokeLinecap="round" fill="none"/>
            </svg>
          </div>
          <figcaption>{profile.location}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Skills() {
  const board = useRef<HTMLDivElement>(null);
  const [selected, select] = useState(0);
  const [layout, reset] = useState(0);
  const reduce = useReducedMotion();
  const skill = profile.skills[selected];
  return (
    <section id="skills" className="ch ch-skills" aria-labelledby="ch-toolbox">
      <div className="ch-wrap">
        <h2 id="ch-toolbox">My Toolbox<span>.</span></h2>
        <div className="ch-controls">
          <span>Drag to arrange · Tap for details</span>
          <button
            onClick={() => {
              reset(layout + 1);
              select(0);
            }}
          >
            ↺ Reset layout
          </button>
        </div>
        <div className="ch-board" ref={board}>
          {profile.skills.map(({ name, tools }, i) => (
            <motion.button
              key={`${layout}-${name}`}
              drag
              dragConstraints={board}
              dragElastic={0}
              dragMomentum={false}
              whileDrag={{ zIndex: 5 }}
              onDragStart={() => select(i)}
              onClick={() => select(i)}
              aria-pressed={i === selected}
              aria-controls="skill-note"
            >
              <span>
                <Sketch kind={name} />
                <b>{tools.split(",")[0]}</b>
              </span>
            </motion.button>
          ))}
        </div>
        <div id="skill-note" className="ch-detail" aria-live="polite" aria-atomic="true">
          <motion.div
            key={skill.name}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <small>{skill.name}</small>
            <strong>{skill.tools}</strong>
            <p>{skill.note}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const reduce = useReducedMotion();
  return (
    <section id="experience" className="ch ch-news" aria-labelledby="ch-story">
      <div className="ch-wrap">
        <small>
          Paper Trail / Issue 05 <span>{profile.location}</span>
        </small>
        <h2 id="ch-story">The Story So Far</h2>
        <div className="ch-columns">
          <div>
            <h3 className="news-kicker">Education</h3>
            {profile.education.map((item) => (
              <article key={item.dates}>
                <small>
                  <span className="news-date">{item.dates}</span> <span>{item.result}</span>
                </small>
                <h4>{item.degree}</h4>
                <p>{item.school}</p>
              </article>
            ))}
          </div>
          <div>
            <h3 className="news-kicker">Project milestones</h3>
            {profile.milestones.map((item) => (
              <article key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.story}</p>
              </article>
            ))}
          </div>
        </div>
        <footer className="news-foot"><span>Filed by {profile.name}</span><a href="#work">Read the project case studies <span aria-hidden="true">↗</span><motion.svg aria-hidden="true" viewBox="0 0 180 10" preserveAspectRatio="none"><motion.path d="M2 8 Q64 0 178 4" initial={reduce ? false : {pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:reduce ? 0 : .5}}/></motion.svg></a></footer>
      </div>
    </section>
  );
}

export function Achievements() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pin = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<
    (typeof profile.achievements)[number] | null
  >(null);
  useEffect(() => {
    if (active) dialog.current?.showModal();
  }, [active]);
  if (!profile.achievements.length) return null;
  return (
    <section
      id="achievements"
      className="ch ch-pins"
      aria-labelledby="ch-awards"
    >
      <div className="ch-wrap">
        <h2 id="ch-awards">Achievements</h2>
        <div className="ch-notes">
          {profile.achievements.map((item, index) => (
            <button
              key={item.title}
              aria-haspopup="dialog"
              onClick={(event) => {
                pin.current = event.currentTarget;
                setActive(item);
              }}
            >
              <small>{String(index + 1).padStart(2, '0')} / {item.type}</small>
              <strong>{item.title}</strong>
              <span>Read note ↗</span>
            </button>
          ))}
        </div>
        {active && (
          <dialog
            ref={dialog}
            onClose={() => {
              setActive(null);
              pin.current?.focus({preventScroll: true});
            }}
            aria-labelledby="ch-note-title"
            aria-describedby="ch-note-detail"
          >
            <small>{active.type}</small>
            <h3 id="ch-note-title">{active.title}</h3>
            <p id="ch-note-detail">{active.detail}</p>
            <form method="dialog">
              <button>Close ×</button>
            </form>
          </dialog>
        )}
      </div>
    </section>
  );
}

export function Contact({direct = false, web3formsKey}: {direct?: boolean; web3formsKey?: string}) {
  const canSend = direct || Boolean(web3formsKey);
  const [draft, setDraft] = useState<{uri: string; text: string} | null>(null);
  const [state, setState] = useState('idle');
  const [toast, setToast] = useState(false);
  const sending = useRef(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 4500);
    return () => clearTimeout(timer);
  }, [toast]);
  async function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const name = String(form.get("name")).trim();
    const message = String(form.get("message")).trim();
    const body = `${message}\r\n\r\n${name}\r\n${form.get("email")}`;
    const uri = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(body)}`;
    const fallback = {uri, text: `To: ${profile.email}\nSubject: Portfolio message from ${name}\n\n${body}`};
    if (!canSend || (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'draft') {
      setDraft(fallback); setState('draft'); return;
    }
    sending.current = true; setState('sending'); setDraft(null);
    try {
      const email = String(form.get('email'));
      if (web3formsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify({
            access_key: web3formsKey,
            name,
            email,
            message,
            subject: `Portfolio postcard from ${name}`,
            replyto: email,
          }),
          signal: AbortSignal.timeout(12000),
        });
        if (res.ok && (await res.json()).success) {formEl.reset(); setState('idle'); setToast(true); return;}
        setState(res.status === 429 ? 'limited' : 'unconfirmed');
      } else {
        const res = await fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({name, email, message}), signal:AbortSignal.timeout(12000)});
        if (res.status === 202 && (await res.json()).code === 'accepted') {formEl.reset(); setState('idle'); setToast(true); return;}
        setState(res.status === 429 ? 'limited' : 'unconfirmed');
      }
    } catch {setState('unconfirmed');} finally {sending.current = false;}
    setDraft(fallback);
  }
  return (
    <section id="contact" className="ch ch-contact" aria-labelledby="ch-hello">
      <div className="ch-wrap">
        <h2 id="ch-hello">
          Let’s make
          <br />
          something.
        </h2>
        <div className="ch-card">
          <form onSubmit={compose} onInput={() => {setDraft(null);setState('idle');}}>
            <fieldset disabled={state === 'sending'}>
            <p className="ch-compose-note">{canSend ? 'Send a postcard to my inbox, or prepare a draft for your email app.' : 'Write a postcard here. Send it from your email.'}</p>
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                required
                pattern=".*\S.*"
                maxLength={80}
              />
            </label>
            <label>
              Your email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                required
                maxLength={1000}
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim() ? "" : "Please write a message.",
                  )
                }
              />
            </label>
            {canSend && <button type="submit">{state === 'sending' ? 'Sending…' : 'Send postcard'}</button>}{' '}
            <button type="submit" value="draft">Prepare email draft</button>
            </fieldset>
            <p role="status" data-state={state}>{state === 'accepted' ? 'Postcard sent! Your message has been delivered.' : state === 'unconfirmed' ? 'Sending could not be confirmed. Your message is still here. You can use your email app instead.' : state === 'limited' ? 'Too many postcards right now. Use your email app or try again in ten minutes.' : state === 'draft' ? 'Draft ready. This draft has not been sent.' : ''}</p>
            {draft && <div className="ch-draft"><a href={draft.uri}>Open draft in email app ↗</a>
              <details><summary>Use webmail instead</summary>
                <label>Copy this into a new email<textarea readOnly value={draft.text} rows={5} onFocus={e => e.currentTarget.select()} /></label>
              </details></div>}
          </form>
          <div className="ch-address">
            <div className="ch-stamp"><Sketch kind="Post" />India</div>
            <small>To</small><strong>{profile.name}</strong>
            <p>{profile.location}</p><a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
        <div className="ch-links">
          <a href={profile.github}>GitHub ↗</a>
          <a href={profile.linkedin}>LinkedIn ↗</a>
          <a href={profile.leetcode}>LeetCode ↗</a>
          <a className="ch-resume" href={profile.resume} download>
            Download résumé ↓
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      {toast && (
        <motion.div
          className="ch-toast"
          role="status"
          aria-live="polite"
          initial={reduce ? false : {opacity: 0, y: 18, scale: 0.96}}
          animate={{opacity: 1, y: 0, scale: 1}}
        >
          <span>✓</span>
          <div>
            <strong>Email sent!</strong>
            <small>Thanks for reaching out — I’ll reply soon.</small>
          </div>
          <button type="button" aria-label="Dismiss notification" onClick={() => setToast(false)}>
            ×
          </button>
        </motion.div>
      )}
    </section>
  );
}
