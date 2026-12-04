"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { filterProjects, type Category, type Content } from "@/content/site";
import BlurText from "@/components/bits/BlurText";
import SpotlightCard from "@/components/bits/SpotlightCard";

const nav = [
  ["about", "about"],
  ["skills", "skills"],
  ["projects", "projects"],
  ["experience", "experience"],
  ["education", "education"],
  ["certificates", "certificates"],
  ["contact", "contact"],
] as const;

export function Portfolio({
  content,
  images,
}: {
  content: Content;
  images: { about: string | null; covers: Record<string, string | null>; shots: string[] };
}) {
  const { ui, person } = content;
  const router = useRouter();
  const sheetRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState("about");
  const [category, setCategory] = useState<Category>("all");
  const [paused, setPaused] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [formNote, setFormNote] = useState("");
  const railRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const projects = filterProjects(content.projects, category);
  const active = content.projects.find((item) => item.id === activeId) ?? null;

  useEffect(() => {
    const saved = sessionStorage.getItem("scrollY");
    if (saved) {
      sessionStorage.removeItem("scrollY");
      window.scrollTo(0, Number(saved));
    }
    const nodes = nav.map(([id]) => document.getElementById(id)).filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target.id) setCurrent(hit.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.2, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
  }, [active]);

  function switchLocale() {
    const next = content.locale === "fa" ? "en" : "fa";
    sessionStorage.setItem("scrollY", String(window.scrollY));
    document.cookie = `locale=${next};path=/;max-age=31536000;samesite=lax`;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "en" ? "ltr" : "rtl";
    router.push(`/${next}${window.location.hash}`, { scroll: false });
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }

  function toggleSidebar() {
    const next = document.documentElement.dataset.sidebar === "collapsed" ? "open" : "collapsed";
    document.documentElement.dataset.sidebar = next;
    localStorage.setItem("sidebar", next);
  }

  function scrollRail(direction: number) {
    const rail = railRef.current;
    if (!rail) return;
    const sign = content.dir === "rtl" ? -1 : 1;
    rail.scrollBy({ left: direction * sign * rail.clientWidth * 0.8, behavior: "smooth" });
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(person.email);
    setCopied(true);
  }

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const response = await fetch("/api/inbox", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: data.get("name"),
        email: data.get("email"),
        body: data.get("body"),
      }),
    });
    setCopied(false);
    setFormNote(response.ok ? ui.sent : ui.sendError);
    if (response.ok) form.reset();
  }

  function renderLinks() {
    return (
      <nav className="nav" aria-label={person.name}>
        {nav.map(([id, key]) => (
          <a key={id} href={`#${id}`} aria-current={current === id} onClick={() => sheetRef.current?.close()}>
            {ui.nav[key]}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <div className="shell">
      <a className="skip" href="#content">{ui.skip}</a>
      <aside className="sidebar">
        <a className="brand" href="#content">{person.name}</a>
        {renderLinks()}
        <div className="side-actions">
          <button className="icon-btn" type="button" onClick={switchLocale}>{ui.lang}</button>
          <button className="icon-btn" type="button" onClick={toggleTheme}>{ui.theme}</button>
          <button className="icon-btn" type="button" onClick={toggleSidebar}>
            <span className="when-open">{ui.collapse}</span>
            <span className="when-collapsed">{ui.expand}</span>
          </button>
        </div>
      </aside>
      <header className="topbar">
        <a className="brand" href="#content">{person.name}</a>
        <button className="icon-btn" type="button" aria-haspopup="dialog" onClick={() => sheetRef.current?.showModal()}>{ui.menu}</button>
      </header>
      <dialog
        className="sheet"
        ref={sheetRef}
        aria-label={ui.menu}
        onClick={(event) => {
          if (event.target === sheetRef.current) sheetRef.current?.close();
        }}
      >
        {renderLinks()}
        <div className="side-actions">
          <button className="icon-btn" type="button" onClick={switchLocale}>{ui.lang}</button>
          <button className="icon-btn" type="button" onClick={toggleTheme}>{ui.theme}</button>
          <button className="text-btn" type="button" onClick={() => sheetRef.current?.close()}>{ui.close}</button>
        </div>
      </dialog>
      <main className="page" id="content">
        <header className="hero">
          <div>
            <BlurText as="h1" className="display" text={person.name} animateBy="words" effect="focus" direction="top" delay={70} blur={8} distance={14} trigger="load" />
            <BlurText className="tagline" text={person.tagline} animateBy="words" effect="blur" direction="top" delay={40} blur={6} distance={10} trigger="load" />
            <p className="sub">{person.title}</p>
            <p className="sub">{person.sub}</p>
            <div className="cta-row">
              <a className="text-btn primary" href="#projects">{ui.viewProjects}</a>
              <a className="text-btn" href={person.resume} download>{ui.resume}</a>
            </div>
          </div>
        </header>

        <section id="about">
          <BlurText as="h2" text={ui.nav.about} animateBy="words" effect="focus" direction="top" delay={40} blur={6} distance={12} trigger="view" />
          <div className="about">
            {images.about ? <Image className="about-photo" src={images.about} alt={person.name} width={900} height={900} /> : null}
            {content.about.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
          </div>
        </section>

        <section id="skills" className="skills" data-paused={paused}>
          <BlurText as="h2" text={ui.nav.skills} animateBy="words" effect="focus" direction="top" delay={40} blur={6} distance={12} trigger="view" />
          <button className="text-btn" type="button" onClick={() => setPaused((value) => !value)}>{paused ? ui.play : ui.pause}</button>
          {content.skills.map((group) => (
            <div className="skill-block" key={group.title}>
              <h3>{group.title}</h3>
              <div className="marquee">
                <div className="marquee-track">
                  {[...group.items, ...group.items].map((item, index) => (
                    <span className="chip" key={`${item}-${index}`}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="chips">
            {content.languages.map((language) => <span className="chip" key={language}>{language}</span>)}
          </div>
        </section>

        <section id="projects">
          <BlurText as="h2" text={ui.nav.projects} animateBy="words" effect="focus" direction="top" delay={40} blur={6} distance={12} trigger="view" />
          <div className="filters" role="group">
            {(Object.keys(ui.filters) as Category[]).map((key) => (
              <button key={key} className="text-btn" type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>
                {ui.filters[key]}
              </button>
            ))}
          </div>
          <div className="rail" ref={railRef} tabIndex={0} onKeyDown={(event) => {
            if (event.key === "ArrowRight") scrollRail(1);
            if (event.key === "ArrowLeft") scrollRail(-1);
          }}>
            {projects.map((project) => (
              <SpotlightCard
                key={project.id}
                className="card spot-card"
                theme="light"
                spotlightColor="var(--primary)"
                intensity={0.7}
                spotlightSize={210}
                softness={0.75}
                borderGlow={0.5}
                style={{ padding: 0, ["--spotlight-card-surface" as string]: "var(--paper)", ["--spotlight-card-shadow" as string]: "var(--shadow-1)", ["--spotlight-card-border" as string]: "var(--line)" }}
              >
                <button className="card-body" type="button" onClick={() => setActiveId(project.id)}>
                  {images.covers[project.id] ? (
                    <Image src={images.covers[project.id] as string} alt="" width={1200} height={800} />
                  ) : (
                    <div className="ph" aria-hidden="true">{project.title.slice(0, 1)}</div>
                  )}
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.role}{project.period ? ` · ${project.period}` : ""}</p>
                    <small>{ui.viewProject}</small>
                  </div>
                </button>
              </SpotlightCard>
            ))}
          </div>
          <div className="rail-controls">
            <button className="text-btn" type="button" onClick={() => scrollRail(-1)}>{ui.prev}</button>
            <button className="text-btn" type="button" onClick={() => scrollRail(1)}>{ui.next}</button>
          </div>
        </section>

        <section id="experience">
          <BlurText as="h2" text={ui.nav.experience} animateBy="words" effect="focus" direction="top" delay={40} blur={6} distance={12} trigger="view" />
          <ol className="journey">
            {content.experience.map((item) => (
              <li key={`${item.org}-${item.period}`}>
                <h3>{item.role}</h3>
                <p className="muted">{item.org} · {item.period}</p>
                {item.points.map((point) => <p key={point}>{point}</p>)}
              </li>
            ))}
          </ol>
        </section>

        <section id="education">
          <BlurText as="h2" text={ui.nav.education} animateBy="words" effect="focus" direction="top" delay={40} blur={6} distance={12} trigger="view" />
          <ol className="timeline">
            {content.education.map((item) => (
              <li key={`${item.org}-${item.period}`}>
                <h3>{item.role}</h3>
                <p className="muted">{item.org} · {item.period}</p>
                {item.points.map((point) => <p key={point}>{point}</p>)}
              </li>
            ))}
          </ol>
        </section>

        <section id="certificates">
          <BlurText as="h2" text={ui.nav.certificates} animateBy="words" effect="focus" direction="top" delay={40} blur={6} distance={12} trigger="view" />
          <div className="cert-grid">
            {content.certifications.map((item) => <article className="cert" key={item}>{item}</article>)}
            {content.awards.map((item) => <article className="cert" key={item}>{item}</article>)}
          </div>
        </section>

        <section id="contact" className="contact">
          <BlurText as="h2" text={ui.contactTitle} animateBy="words" effect="focus" direction="top" delay={40} blur={6} distance={12} trigger="view" />
          <p>{ui.contactBody}</p>
          <div className="links">
            <a href={person.phoneHref}>{ui.phone}: {person.phone}</a>
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <button className="text-btn" type="button" onClick={copyEmail}>{ui.copyEmail}</button>
            <a href={person.linkedin}>LinkedIn</a>
            <a href={person.talentaz}>Talentaz</a>
            <a className="text-btn primary" href={person.resume} download>{ui.resume}</a>
          </div>
          <p className="live" aria-live="polite">{copied ? ui.copied : formNote}</p>
          <form onSubmit={sendMessage}>
            <label>{ui.name}<input name="name" required autoComplete="name" /></label>
            <label>{ui.email}<input name="email" type="email" required autoComplete="email" /></label>
            <label>{ui.message}<textarea name="body" required rows={4} /></label>
            <button className="text-btn primary" type="submit">{ui.send}</button>
          </form>
        </section>
        <footer>{person.name}</footer>
      </main>
      <dialog ref={dialogRef} onClose={() => setActiveId(null)} aria-labelledby="project-title">
        {active ? (
          <article className="case">
            <h2 id="project-title">{active.title}</h2>
            <p className="muted">{active.role}{active.period ? ` · ${active.period}` : ""}</p>
            <p>{active.summary}</p>
            <h3>{ui.problem}</h3>
            <p>{active.problem}</p>
            <h3>{ui.myRole}</h3>
            <p>{active.role}</p>
            <h3>{ui.action}</h3>
            <p>{active.action}</p>
            {active.results.length > 0 ? (
              <>
                <h3>{ui.result}</h3>
                <ul>{active.results.map((result) => <li key={result}>{result}</li>)}</ul>
              </>
            ) : null}
            <div className="chips">{active.tags.map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div>
            {active.id === "talentaz" ? images.shots.map((shot) => (
              <Image key={shot} src={shot} alt={active.title} width={1600} height={1000} />
            )) : null}
            <div className="cta-row">
              {active.url ? <a className="text-btn primary" href={active.url}>{ui.live}</a> : null}
              <button className="text-btn" type="button" onClick={() => dialogRef.current?.close()}>{ui.close}</button>
            </div>
          </article>
        ) : null}
      </dialog>
    </div>
  );
}
