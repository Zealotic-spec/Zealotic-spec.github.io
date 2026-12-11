import { useState } from "react";
import portrait from "./assets/nurislam-portrait.png";

type IconName = "arrow" | "code" | "github" | "linkedin" | "mail" | "menu" | "spark" | "x";

function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    code: (
      <>
        <path d="m8 9-4 3 4 3" />
        <path d="m16 9 4 3-4 3" />
        <path d="m14 5-4 14" />
      </>
    ),
    github: (
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5-.1 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 7A4.8 4.8 0 0 0 8 18v4" />
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <path d="M2 9h4v12H2z" />
        <path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      </>
    ),
    mail: (
      <>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 17h16" />
      </>
    ),
    spark: (
      <path d="m12 3-1.8 4.8L5 10l5.2 2.2L12 17l1.8-4.8L19 10l-5.2-2.2L12 3Z" />
    ),
    x: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

const projects = [
  {
    number: "01",
    title: "StudyFlow",
    description:
      "A focused study companion that turns big goals into simple daily plans, helping students build consistent learning habits.",
    tags: ["React", "UI Design", "Productivity"],
    color: "bg-[#b8ff57]",
    visual: (
      <div className="relative mx-auto h-55 w-[86%] max-w-110 rounded-t-[1.7rem] border-6 border-b-0 border-[#151b1b] bg-[#f8faf2] p-4 shadow-2xl sm:h-65">
        <div className="mb-5 flex items-center justify-between">
          <span className="h-3 w-20 rounded-full bg-[#151b1b]" />
          <span className="size-7 rounded-full bg-[#b8ff57]" />
        </div>
        <p className="text-xs font-bold text-[#65706c]">TODAY&apos;S FOCUS</p>
        <div className="mt-2 h-4 w-2/3 rounded-full bg-[#151b1b]" />
        <div className="mt-5 grid grid-cols-3 gap-2">
          {["72%", "04", "12d"].map((item) => (
            <div className="rounded-xl bg-white p-3 shadow-sm" key={item}>
              <p className="text-lg font-black text-[#151b1b]">{item}</p>
              <div className="mt-2 h-1.5 rounded-full bg-[#dfe6df]" />
            </div>
          ))}
        </div>
        <div className="mt-4 h-13 rounded-xl bg-[#edf1ea] p-3">
          <div className="h-2 w-1/2 rounded-full bg-[#87918c]" />
          <div className="mt-2 h-2 w-4/5 rounded-full bg-[#ccd4cd]" />
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "EcoScan AI",
    description:
      "A concept that uses computer vision to identify everyday waste and explain how to dispose of it responsibly.",
    tags: ["Python", "AI Concept", "Research"],
    color: "bg-[#a4e9ff]",
    visual: (
      <div className="relative mx-auto flex h-55 w-[86%] max-w-110 items-center justify-center overflow-hidden sm:h-65">
        <div className="absolute size-50 rounded-full border border-[#151b1b]/15" />
        <div className="absolute size-35 rounded-full border border-[#151b1b]/20" />
        <div className="relative flex size-24 rotate-6 items-center justify-center rounded-[2rem] border-5 border-[#151b1b] bg-[#f8faf2] shadow-[10px_10px_0_#151b1b]">
          <svg className="size-12 text-[#151b1b]" fill="none" viewBox="0 0 48 48">
            <path d="M11 37c-2-16 7-25 27-26 0 18-8 28-27 26Z" fill="#b8ff57" stroke="currentColor" strokeWidth="3" />
            <path d="M12 36c6-8 12-13 22-19" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
          </svg>
        </div>
        <span className="absolute left-2 top-5 rounded-full border border-[#151b1b] bg-white px-3 py-1.5 text-xs font-black">SCANNING</span>
        <span className="absolute bottom-4 right-2 rounded-full bg-[#151b1b] px-3 py-1.5 text-xs font-black text-white">92% MATCH</span>
      </div>
    ),
  },
  {
    number: "03",
    title: "CodeQuest",
    description:
      "A playful coding quiz experience designed to make learning programming fundamentals feel like an adventure.",
    tags: ["JavaScript", "Game Design", "CSS"],
    color: "bg-[#ffc4e6]",
    visual: (
      <div className="relative mx-auto h-55 w-[86%] max-w-110 overflow-hidden rounded-[1.7rem] border-5 border-[#151b1b] bg-[#28233d] p-5 shadow-[10px_10px_0_rgba(21,27,27,.25)] sm:h-65">
        <div className="flex items-center justify-between text-white">
          <span className="font-mono text-xs text-[#b8ff57]">LEVEL_03</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs">800 XP</span>
        </div>
        <div className="mt-7 rounded-xl bg-[#171426] p-4 font-mono text-xs leading-6 text-[#a4e9ff]">
          <span className="text-[#ffc4e6]">const</span> future = <span className="text-[#b8ff57]">learn</span>();
          <br />
          <span className="text-white/50">// choose your next move</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <span className="rounded-lg border border-white/15 p-2 text-center text-xs font-bold text-white">BUILD</span>
          <span className="rounded-lg bg-[#b8ff57] p-2 text-center text-xs font-black text-[#151b1b]">EXPLORE</span>
        </div>
      </div>
    ),
  },
];

const skills = [
  ["Web Development", "HTML, CSS, JavaScript, React", "01"],
  ["AI & Machine Learning", "Python, data basics, curious experiments", "02"],
  ["Design Thinking", "Figma, prototyping, user-first ideas", "03"],
  ["Always Learning", "Research, teamwork, asking better questions", "04"],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050806] text-[#edfff2]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#b8ff57]/20 bg-[#050806]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a className="flex items-center gap-2 font-black tracking-[-0.04em]" href="#top" onClick={closeMenu}>
            <span className="flex size-9 items-center justify-center rounded-sm border border-[#b8ff57]/50 bg-[#b8ff57]/10 text-[#b8ff57] shadow-[0_0_24px_rgba(184,255,87,.18)]">
              <Icon className="size-5" name="code" />
            </span>
            NURISLAM<span className="text-[#b8ff57]">.SYS</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-bold md:flex">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#projects">Projects</a>
            <a className="nav-link" href="#skills">Skills</a>
            <a className="clip-button bg-[#b8ff57] px-6 py-3 font-mono text-xs text-[#050806] transition hover:shadow-[0_0_28px_rgba(184,255,87,.35)]" href="#contact">INIT_CONTACT</a>
          </nav>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center border border-[#b8ff57]/30 text-[#b8ff57] md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#b8ff57]/20 bg-[#050806] px-5 py-5 md:hidden">
            {["About", "Projects", "Skills", "Contact"].map((item) => (
              <a className="block border-b border-[#b8ff57]/10 py-4 font-mono text-lg font-bold" href={`#${item.toLowerCase()}`} key={item} onClick={closeMenu}>
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section className="tech-grid relative px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28" id="top">
        <div className="pointer-events-none absolute -right-20 top-20 size-100 rounded-full bg-[#00e5ff]/12 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 size-100 rounded-full bg-[#b8ff57]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative">
            <div className="mb-8 inline-flex items-center gap-3 border border-[#b8ff57]/30 bg-[#b8ff57]/5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#b8ff57]">
              <span className="size-2 animate-pulse bg-[#b8ff57] shadow-[0_0_12px_#b8ff57]" />
              SYSTEM ONLINE // STUDENT_BUILDER
            </div>
            <p className="mb-4 font-mono text-sm tracking-[.24em] text-[#00e5ff]">HELLO_WORLD, I&apos;M</p>
            <h1 className="max-w-4xl text-[clamp(4rem,9vw,7.6rem)] font-black leading-[0.82] tracking-[-0.075em]">
              NURI<span className="text-outline">SLAM</span>
            </h1>
            <h2 className="mt-7 max-w-2xl text-2xl font-bold leading-tight text-white/85 sm:text-4xl">
              Coding ideas into <span className="text-[#b8ff57]">tomorrow&apos;s reality.</span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/55">
              High school student exploring the edge of technology, artificial intelligence, and human potential.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="clip-button group inline-flex items-center gap-3 bg-[#b8ff57] px-7 py-4 font-mono text-sm font-bold text-[#050806] transition hover:shadow-[0_0_30px_rgba(184,255,87,.3)]" href="#projects">
                VIEW_PROJECTS
                <Icon className="size-5 transition group-hover:translate-x-1" name="arrow" />
              </a>
              <a className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-7 py-4 font-mono text-sm font-bold transition hover:border-[#00e5ff] hover:text-[#00e5ff]" href="#contact">
                CONTACT_ME
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-125">
            <div className="absolute -inset-3 border border-[#b8ff57]/25" />
            <div className="absolute -right-5 -top-5 size-20 border-r-2 border-t-2 border-[#00e5ff]" />
            <div className="absolute -bottom-5 -left-5 size-20 border-b-2 border-l-2 border-[#b8ff57]" />
            <div className="relative overflow-hidden border border-white/10 bg-[#0d1410] p-3">
              <div className="absolute inset-0 z-10 bg-[linear-gradient(transparent_50%,rgba(0,0,0,.12)_50%)] bg-[length:100%_4px]" />
              <img className="aspect-square w-full object-cover object-top grayscale-[15%] contrast-[1.05]" src={portrait} alt="Portrait of Nurislam" />
              <div className="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between bg-gradient-to-t from-[#050806] via-[#050806]/70 to-transparent px-4 pb-4 pt-20">
                <div>
                  <p className="font-mono text-[10px] tracking-[.18em] text-[#b8ff57]">IDENTITY VERIFIED</p>
                  <p className="mt-1 text-xl font-black">NURISLAM // 01</p>
                </div>
                <span className="size-3 animate-pulse bg-[#00e5ff] shadow-[0_0_14px_#00e5ff]" />
              </div>
            </div>
            <span className="absolute -right-7 top-1/3 z-20 hidden bg-[#00e5ff] px-3 py-1 font-mono text-[10px] font-bold text-[#050806] sm:block">AI_EXPLORER</span>
          </div>
        </div>
        <div className="mx-auto mt-22 grid max-w-7xl grid-cols-2 gap-px border border-[#b8ff57]/15 bg-[#b8ff57]/15 md:grid-cols-4">
          {[
            ["3+", "Projects built"],
            ["2 yrs", "Coding journey"],
            ["∞", "Ideas to explore"],
            ["2028", "University bound"],
          ].map(([value, label]) => (
            <div className="bg-[#080d0a] p-6 sm:p-8" key={label}>
              <p className="font-mono text-3xl font-black tracking-tight text-[#b8ff57] sm:text-4xl">{value}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-white/45">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#b8ff57]/30 bg-[#b8ff57] py-3 text-[#050806]">
        <div className="marquee-track flex w-max items-center gap-6 whitespace-nowrap text-sm font-black uppercase tracking-[0.25em]">
          {[...Array(2)].flatMap((_, group) =>
            ["Curious by nature", "Building with purpose", "Powered by questions", "Open to opportunities"].map((item) => (
              <span className="flex items-center gap-6" key={`${group}-${item}`}>
                {item} <Icon className="size-4" name="spark" />
              </span>
            )),
          )}
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:py-36" id="about">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="section-label">01 / About me</p>
            <div className="relative mt-10 hidden h-72 overflow-hidden rounded-[2rem] bg-[#b8ff57] lg:block">
              <div className="absolute -bottom-10 -left-8 size-52 rounded-full border-[35px] border-[#151b1b]" />
              <div className="absolute right-8 top-8 font-mono text-xs font-bold leading-6">
                &lt;dream&gt;
                <br />
                &nbsp;&nbsp;think();
                <br />
                &nbsp;&nbsp;build();
                <br />
                &lt;/dream&gt;
              </div>
              <span className="absolute bottom-8 right-8 flex size-16 rotate-12 items-center justify-center rounded-full bg-white">
                <Icon className="size-8" name="code" />
              </span>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.04em] sm:text-6xl">
              I&apos;m not waiting for the future. <span className="text-white/35">I&apos;m learning how to shape it.</span>
            </h2>
            <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
              <p className="leading-relaxed text-white/55">
                My journey started with a simple question: “How does this work?” That curiosity led me from editing my first lines of HTML to exploring Python, AI, and human-centered design.
              </p>
              <p className="leading-relaxed text-white/55">
                I&apos;m currently building projects, joining challenges, and preparing to study computer science and artificial intelligence at university. I care about technology that makes learning and everyday life better.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#edf2ea] px-5 py-24 text-[#151b1b] sm:px-8 lg:py-32" id="projects">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="section-label">02 / Selected projects</p>
              <h2 className="mt-5 text-5xl font-black tracking-[-0.055em] sm:text-7xl">Things I&apos;ve made</h2>
            </div>
            <p className="max-w-sm text-[#65706c]">Small experiments, big lessons. Each project is a step forward in my journey.</p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article className="project-card group overflow-hidden rounded-[2rem] border border-[#151b1b]/20 bg-[#f3f5ed]" key={project.title}>
                <div className={`${project.color} flex h-72 items-end overflow-hidden pt-8 sm:h-80 lg:h-72 xl:h-80`}>{project.visual}</div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs font-bold text-[#718078]">PROJECT / {project.number}</p>
                      <h3 className="mt-2 text-3xl font-black tracking-tight">{project.title}</h3>
                    </div>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#151b1b]/20 transition group-hover:rotate-[-35deg] group-hover:bg-[#151b1b] group-hover:text-white">
                      <Icon name="arrow" />
                    </span>
                  </div>
                  <p className="mt-4 leading-relaxed text-[#5c6762]">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span className="rounded-full border border-[#151b1b]/15 bg-white px-3 py-1.5 text-xs font-bold" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:py-32" id="skills">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
            <div>
              <p className="section-label">03 / My toolkit</p>
              <h2 className="mt-5 text-5xl font-black tracking-[-0.05em] sm:text-6xl">Skills in progress.</h2>
              <p className="mt-6 max-w-sm leading-relaxed text-white/50">
                I&apos;m early in the journey — and that&apos;s exciting. Here&apos;s what I&apos;m learning and using right now.
              </p>
            </div>
            <div className="border-t border-white/25">
              {skills.map(([title, description, number]) => (
                <div className="skill-row group grid gap-3 border-b border-white/15 py-6 sm:grid-cols-[3rem_1fr_1fr] sm:items-center" key={number}>
                  <span className="font-mono text-xs font-bold text-[#718078]">{number}</span>
                  <h3 className="text-xl font-black transition group-hover:translate-x-2">{title}</h3>
                  <p className="text-sm text-white/45">{description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-24 overflow-hidden rounded-[2.5rem] bg-[#151b1b] px-7 py-10 text-white sm:px-12 sm:py-14">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[.2em] text-[#b8ff57]">Next destination</p>
                <h3 className="mt-5 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">Computer Science + AI at university</h3>
              </div>
              <div className="relative">
                <div className="absolute left-[13%] right-[13%] top-4 h-px bg-white/25" />
                <div className="relative grid grid-cols-4 gap-2 text-center">
                  {[
                    ["Now", "Build"],
                    ["Next", "Learn"],
                    ["2028", "Study"],
                    ["Future", "Impact"],
                  ].map(([top, bottom], index) => (
                    <div key={top}>
                      <span className={`mx-auto block size-8 rounded-full border-7 border-[#151b1b] ${index === 0 ? "bg-[#b8ff57]" : "bg-white"}`} />
                      <p className="mt-3 text-xs font-bold text-white/50">{top}</p>
                      <p className="mt-1 text-sm font-black">{bottom}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#b8ff57] px-5 pb-8 pt-20 text-[#151b1b] sm:px-8 sm:pt-28" id="contact">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[.2em]">04 / Get in touch</p>
          <div className="mt-8 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <h2 className="max-w-4xl text-[clamp(3.4rem,8vw,7.5rem)] font-black leading-[.88] tracking-[-0.07em]">
              Let&apos;s build something meaningful.
            </h2>
            <a className="group flex size-28 shrink-0 items-center justify-center rounded-full bg-[#151b1b] text-white transition hover:rotate-[-8deg] hover:scale-105 sm:size-36" href="mailto:hello@example.com" aria-label="Send Nurislam an email">
              <Icon className="size-10 transition group-hover:translate-x-1" name="arrow" />
            </a>
          </div>
          <div className="mt-18 flex flex-col justify-between gap-6 border-t border-[#151b1b]/25 pt-7 text-sm font-bold sm:flex-row sm:items-center">
            <p>Designed &amp; built with curiosity — 2025</p>
            <div className="flex gap-5">
              <a className="flex items-center gap-2 hover:underline" href="mailto:hello@example.com"><Icon className="size-4" name="mail" /> Email</a>
              <a className="flex items-center gap-2 hover:underline" href="https://github.com" target="_blank" rel="noreferrer"><Icon className="size-4" name="github" /> GitHub</a>
              <a className="flex items-center gap-2 hover:underline" href="https://linkedin.com" target="_blank" rel="noreferrer"><Icon className="size-4" name="linkedin" /> LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
