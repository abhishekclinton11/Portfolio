import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import {
  RESUME_FILE,
  degrees,
  hero,
  initiatives,
  profile,
  roles,
  skills,
  summary,
} from './content';

const resumeHref = `${import.meta.env.BASE_URL}${encodeURI(RESUME_FILE)}`;
const photoSrc = `${import.meta.env.BASE_URL}Profile.jpeg`;

/* ---------- dates ---------- */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseMonth(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  return { y, m };
}

function formatMonth(ym: string) {
  const { y, m } = parseMonth(ym);
  return `${MONTHS[m - 1]} ${y}`;
}

function formatRange(start: string, end: string | null) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

/* ---------- helpers ---------- */

// Soft light that follows the pointer across glass cards.
function trackSpotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return { ref, inView };
}

/* ---------- icons ---------- */

function Icon({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ArrowUpRight = ({ size = 16 }: { size?: number }) => (
  <Icon size={size}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Icon>
);

const ArrowDown = () => (
  <Icon size={34}>
    <path d="M12 3v18" />
    <path d="m5 14 7 7 7-7" />
  </Icon>
);

const ArrowRight = () => (
  <Icon size={26}>
    <path d="M3 12h18" />
    <path d="m14 5 7 7-7 7" />
  </Icon>
);

const DownloadIcon = () => (
  <Icon>
    <path d="M12 4v11" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 20h14" />
  </Icon>
);

/* ---------- top bar ---------- */

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
];

function TopBar() {
  const [active, setActive] = useState('work');

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.4;
      let current = 'work';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const index = Math.max(0, SECTIONS.findIndex((s) => s.id === active));

  return (
    <header className="topbar">
      <a href="#top" className="brand">
        <span className="brand-name">{profile.name}</span>
        <span className="brand-role">{profile.currentRole}</span>
      </a>

      <nav className="pill" aria-label="Sections" style={{ '--i': index } as CSSProperties}>
        <span className="pill-thumb" aria-hidden="true" />
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
            {s.label}
          </a>
        ))}
      </nav>

      <div className="toplinks">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <a href={resumeHref} target="_blank" rel="noopener noreferrer">
          Resume <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}

/* ---------- window chrome ---------- */

function WindowChrome({ status }: { status?: ReactNode }) {
  return (
    <div className="chrome" aria-hidden="true">
      <span className="lights">
        <i />
        <i />
        <i />
      </span>
      {status}
    </div>
  );
}

/* ---------- hero ---------- */

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="frame hero-frame">
        <div className="window hero-window">
          <WindowChrome
            status={
              <span className="status">
                <span className="status-dot" aria-hidden="true" />
                Delivering
              </span>
            }
          />
          <div className="hero-body">
            <h1 className="hero-title">
              {hero.lines.map((line, i) => (
                <span key={line} className="hero-line">
                  {line}
                  {i === hero.lines.length - 1 && (
                    <>
                      {' '}
                      <em className="metal">{hero.accent}</em>
                    </>
                  )}
                </span>
              ))}
            </h1>

            <div className="hero-meta">
              <p className="hero-current">{hero.current}</p>
              <p className="hero-formerly">{hero.formerly}</p>
            </div>

            <ul className="hero-platforms" aria-label="Platforms">
              {profile.platforms.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <a href="#career" className="hero-down" aria-label="Scroll to career timeline">
              <ArrowDown />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- career timeline ---------- */

function Timeline() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const axisStart = 2022;
  const now = new Date();
  const axisEndYear = now.getFullYear() + (now.getMonth() >= 9 ? 1 : 0);
  const total = (axisEndYear + 1 - axisStart) * 12;
  const nowIndex = (now.getFullYear() - axisStart) * 12 + now.getMonth() + 1;

  const pos = (ym: string, inclusive = false) => {
    const { y, m } = parseMonth(ym);
    return (((y - axisStart) * 12 + (m - 1) + (inclusive ? 1 : 0)) / total) * 100;
  };
  const yearLeft = (y: number) => `${((y - axisStart) * 12 * 100) / total}%`;

  const years: number[] = [];
  for (let y = axisStart; y <= axisEndYear; y += 1) years.push(y);

  const gridlines = years.map((y) => <span key={y} className="tl-grid" style={{ left: yearLeft(y) }} aria-hidden="true" />);

  return (
    <section id="career" className="block" aria-labelledby="career-title">
      <div className="block-head">
        <h2 id="career-title" className="block-title">
          Career at a <em className="metal">glance</em>
        </h2>
        <p className="block-note">Each bar is one role, drawn from its start to end date.</p>
      </div>

      <div className="frame" onPointerMove={trackSpotlight}>
        <div className={`window timeline${inView ? ' is-in' : ''}`} ref={ref}>
          <WindowChrome />
          <div className="tl-body">
            <div className="tl-row tl-axis" aria-hidden="true">
              <div />
              <div className="tl-track">
                {years.map((y) => (
                  <span key={y} className="tl-year" style={{ left: yearLeft(y) }}>
                    {y}
                  </span>
                ))}
              </div>
            </div>

            <ol className="tl-list">
              {[...roles].reverse().map((r, i) => {
                const left = pos(r.start);
                const right = r.end ? pos(r.end, true) : (nowIndex / total) * 100;
                const current = r.end === null;
                return (
                  <li key={r.start} className="tl-row">
                    <div className="tl-label">
                      <span className="tl-company">{r.short}</span>
                      <span className="tl-dates">{formatRange(r.start, r.end)}</span>
                    </div>
                    <div className="tl-track">
                      {gridlines}
                      <span
                        className={`tl-bar${current ? ' is-current' : ''}`}
                        style={{ left: `${left}%`, width: `${right - left}%`, transitionDelay: `${i * 120}ms` }}
                        aria-hidden="true"
                      >
                        {current && <span className="tl-live" />}
                      </span>
                    </div>
                  </li>
                );
              })}
              <li className="tl-row">
                <div className="tl-label">
                  <span className="tl-company">Degrees</span>
                  <span className="tl-dates">Graduation dates</span>
                </div>
                <div className="tl-track">
                  {gridlines}
                  {degrees.map((d) => (
                    <span key={d.date} className="tl-milestone" style={{ left: `${pos(d.date, true)}%` }}>
                      <span className="tl-diamond" aria-hidden="true" />
                      <span className="tl-milestone-label">
                        {d.short}, {formatMonth(d.date)}
                      </span>
                    </span>
                  ))}
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- work ---------- */

function RoleCard({ role, defaultOpen }: { role: (typeof roles)[number]; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `role-${role.start}`;
  return (
    <article className={`frame role${open ? ' is-open' : ''}`} onPointerMove={trackSpotlight}>
      <div className="card">
        <button
          type="button"
          className="role-head"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="role-heading">
            <span className="role-company">{role.short}</span>
            <span className="role-line">
              <strong>
                {role.title}, {formatRange(role.start, role.end)}
              </strong>{' '}
              — {role.summary}
            </span>
          </span>
          <span className="role-arrow">
            <ArrowRight />
          </span>
        </button>

        <div id={panelId} className="role-panel" role="region" aria-label={`${role.short} details`}>
          <div className="role-panel-inner">
            <div className="role-detail">
              <ul className="role-points">
                {role.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="role-side">
                <p className="role-side-label">{role.company}</p>
                {role.companyNote && <p className="role-side-note">{role.companyNote}</p>}
                <p className="role-side-note">{role.location}</p>
                <ul className="chips">
                  {role.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="block" aria-labelledby="work-title">
      <div className="block-head">
        <h2 id="work-title" className="block-title">
          Selected <em className="metal">work</em>
        </h2>
        <p className="block-note">Open a role to see what I did there.</p>
      </div>
      <div className="stack">
        {roles.map((r, i) => (
          <RoleCard key={r.start} role={r} defaultOpen={i === 0} />
        ))}
      </div>

      <div className="initiatives">
        {initiatives.map((p) => (
          <div key={p.title} className="frame" onPointerMove={trackSpotlight}>
            <div className="card initiative">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- skills ---------- */

function Skills() {
  return (
    <section id="skills" className="block" aria-labelledby="skills-title">
      <div className="block-head">
        <h2 id="skills-title" className="block-title">
          The <em className="metal">toolkit</em>
        </h2>
        <p className="block-note">Platforms, ad tech and analytics I work in day to day.</p>
      </div>
      <div className="frame" onPointerMove={trackSpotlight}>
        <dl className="card skills">
          {skills.map((s) => (
            <div key={s.group} className="skill-row">
              <dt>{s.group}</dt>
              <dd>
                <ul className="chips">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- about ---------- */

function About() {
  return (
    <section id="about" className="block" aria-labelledby="about-title">
      <div className="block-head">
        <h2 id="about-title" className="block-title">
          A little <em className="metal">about me</em>
        </h2>
      </div>
      <div className="about">
        <div className="frame about-photo">
          <img src={photoSrc} alt={`Portrait of ${profile.name}`} width={896} height={814} />
        </div>
        <div className="about-text">
          <p className="about-summary">{summary}</p>
          <div className="education">
            <h3 className="education-title">Education</h3>
            <ul>
              {degrees.map((d) => (
                <li key={d.degree}>
                  <span className="edu-degree">{d.degree}</span>
                  <span className="edu-school">
                    {d.school}, {d.location}
                  </span>
                  <span className="edu-date">{formatMonth(d.date)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- contact + footer ---------- */

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact-title">
        Let&rsquo;s <em className="metal">talk.</em>
      </h2>
      <a className="contact-email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="contact-actions">
        <a className="btn btn-light" href={resumeHref} download="Abhishek_Clinton_Resume.pdf">
          <DownloadIcon />
          Download resume
        </a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <a className="btn" href={profile.phoneHref}>
          {profile.phone}
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cols">
        <div>
          <p className="footer-label">Main</p>
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <ul>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={resumeHref} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>Email</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p>References available on request.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden="true" />
      <TopBar />
      <main id="main">
        <Hero />
        <div className="container">
          <Timeline />
          <Work />
          <Skills />
          <About />
          <Contact />
        </div>
      </main>
      <div className="container">
        <Footer />
      </div>
    </>
  );
}
