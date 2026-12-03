import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import {
  RESUME_FILE,
  degrees,
  hero,
  initiatives,
  places,
  profile,
  roles,
  skills,
  summary,
} from './content';
import type { PlaceId } from './content';
import { LAND, project } from './worldDots';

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

/* ---------- career map ---------- */

const U = 10; // svg units per map cell
const VIEW = { x: 200, y: 20, w: 1120, h: 520 }; // roughly 130W to 150E, 75N to 55S

const toSvg = (lon: number, lat: number) => {
  const p = project(lon, lat);
  return { x: p.x * U + U / 2, y: p.y * U + U / 2 };
};

const PINS = places.map((p) => ({ ...p, ...toSvg(p.lon, p.lat) }));
const CURRENT_PLACE = roles.find((r) => r.end === null)?.place;

// Land dots inside the view, brighter close to a pin.
const DOTS = LAND.map(([c, r]) => {
  const x = c * U + U / 2;
  const y = r * U + U / 2;
  const d = Math.min(...PINS.map((p) => Math.hypot(p.x - x, p.y - y)));
  return { x, y, o: 0.12 + 0.5 * Math.max(0, 1 - d / 110) };
}).filter((d) => d.x > VIEW.x && d.x < VIEW.x + VIEW.w && d.y > VIEW.y && d.y < VIEW.y + VIEW.h);

// Flight path from the first place to the current one, bowed north like a great circle.
const FROM = PINS[0];
const TO = PINS[PINS.length - 1];
const ARC = `M${FROM.x} ${FROM.y} Q${(FROM.x + TO.x) / 2} ${Math.min(FROM.y, TO.y) - Math.abs(FROM.x - TO.x) * 0.42} ${TO.x} ${TO.y}`;

const year = (ym: string) => Number(ym.slice(0, 4));

function formatYears(start: string, end: string | null) {
  if (!end) return `${year(start)} – now`;
  return year(start) === year(end) ? `${year(start)}` : `${year(start)} – ${year(end)}`;
}

function placeStops(id: PlaceId) {
  const items = [
    ...roles
      .filter((r) => r.place === id)
      .map((r) => ({ key: r.start, sort: r.start, name: r.short, detail: `${r.title.split(' – ')[0]}, ${formatYears(r.start, r.end)}` })),
    ...degrees
      .filter((d) => d.place === id)
      .map((d) => ({ key: d.date, sort: d.date, name: d.schoolShort, detail: `${d.label}, ${year(d.date)}` })),
  ].sort((a, b) => b.sort.localeCompare(a.sort));
  const starts = [
    ...roles.filter((r) => r.place === id).map((r) => year(r.start)),
    ...degrees.filter((d) => d.place === id).map((d) => year(d.date)),
  ];
  const ends = [
    ...roles.filter((r) => r.place === id).map((r) => (r.end ? year(r.end) : Infinity)),
    ...degrees.filter((d) => d.place === id).map((d) => year(d.date)),
  ];
  const from = Math.min(...starts);
  const to = Math.max(...ends);
  const span = to === Infinity ? `${from} – now` : from === to ? `${from}` : `${from} – ${to}`;
  return { items, span };
}

function CareerMap() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  return (
    <section id="career" className="block" aria-labelledby="career-title">
      <div className="block-head">
        <h2 id="career-title" className="block-title">
          From India to <em className="metal">New York</em>
        </h2>
        <p className="block-note">Where I&rsquo;ve studied and worked, from 2022 to today.</p>
      </div>

      <div className="frame" onPointerMove={trackSpotlight}>
        <div className={`window map-window${inView ? ' is-in' : ''}`} ref={ref}>
          <WindowChrome />
          <div className="map-canvas">
            <svg
              className="map-svg"
              viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
              role="img"
              aria-label="World map with a path from India to the New York area"
            >
              <defs>
                <linearGradient id="arc-grad" gradientUnits="userSpaceOnUse" x1={FROM.x} y1={FROM.y} x2={TO.x} y2={TO.y}>
                  <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
                  <stop offset="1" stopColor="#fff" stopOpacity="1" />
                </linearGradient>
                <radialGradient id="pin-glow">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g className="map-dots">
                {DOTS.map((d) => (
                  <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={2.3} fillOpacity={d.o} />
                ))}
              </g>

              <path className="map-arc-base" d={ARC} />
              <path id="career-arc" className="map-arc" d={ARC} pathLength={1} />
              {inView && !reduceMotion && (
                <circle className="map-comet" r={4}>
                  <animateMotion dur="4s" begin="1.8s" repeatCount="indefinite" path={ARC} />
                </circle>
              )}

              {PINS.map((p) => (
                <g
                  key={p.id}
                  className={`map-pin${p.id === CURRENT_PLACE ? ' is-current' : ''}`}
                  transform={`translate(${p.x} ${p.y})`}
                >
                  <circle className="pin-halo" r={34} />
                  <circle className="pin-pulse" r={9} />
                  <circle className="pin-ring" r={9} />
                  <circle className="pin-core" r={5} />
                  <text className="pin-label" x={14} y={5}>
                    {p.name}
                  </text>
                </g>
              ))}
            </svg>

            <ol className="map-stops">
              {PINS.map((p, i) => {
                const { items, span } = placeStops(p.id);
                const style = {
                  '--px': `${((p.x - VIEW.x) / VIEW.w) * 100}%`,
                  '--py': `${((p.y - VIEW.y) / VIEW.h) * 100}%`,
                  '--ax': i === 0 ? 0.72 : 0.3,
                } as CSSProperties;
                return (
                  <li key={p.id} className={`stop${p.id === CURRENT_PLACE ? ' is-current' : ''}`} style={style}>
                    <div className="stop-head">
                      <h3 className="stop-name">{p.name}</h3>
                      <span className="stop-span">{span}</span>
                    </div>
                    <ul className="stop-list">
                      {items.map((it) => (
                        <li key={it.key}>
                          <span className="stop-item">{it.name}</span>
                          <span className="stop-detail">{it.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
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
          <CareerMap />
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
