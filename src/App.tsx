import type { ReactNode } from 'react';
import {
  RESUME_FILE,
  degrees,
  focusAreas,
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

/* ---------- icons (inline so the site needs no icon package) ---------- */

function Icon({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const DownloadIcon = () => (
  <Icon>
    <path d="M12 4v11" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 20h14" />
  </Icon>
);

const MailIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Icon>
);

const PhoneIcon = () => (
  <Icon>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </Icon>
);

const LinkedInIcon = () => (
  <Icon>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
);

/* ---------- layout pieces ---------- */

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap section-grid">
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

function Nav() {
  const links = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ];
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-name">
          {profile.name}
        </a>
        <nav aria-label="Sections">
          <ul className="nav-links">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={resumeHref} download="Abhishek_Clinton_Resume.pdf" className="btn btn-small">
          Résumé
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-role">
            <span className="live-dot" aria-hidden="true" />
            {profile.currentRole} at {profile.currentCompany}, {profile.currentLocation}
          </p>
          <p className="hero-lead">{profile.lead}</p>
          <div className="hero-actions">
            <a href={resumeHref} download="Abhishek_Clinton_Resume.pdf" className="btn">
              <DownloadIcon />
              Download résumé
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              <MailIcon />
              Email me
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>
        </div>
        <figure className="hero-photo">
          <img src={photoSrc} alt={`Portrait of ${profile.name}`} width={896} height={814} />
        </figure>
      </div>
      <div className="wrap">
        <Timeline />
      </div>
    </section>
  );
}

/* ---------- career timeline: roles drawn like campaign flights ---------- */

function Timeline() {
  const axisStart = 2022;
  const now = new Date();
  const axisEndYear = now.getFullYear() + (now.getMonth() >= 9 ? 1 : 0);
  const total = (axisEndYear + 1 - axisStart) * 12;
  const nowIndex = (now.getFullYear() - axisStart) * 12 + now.getMonth() + 1;

  const pos = (ym: string, inclusive = false) => {
    const { y, m } = parseMonth(ym);
    return (((y - axisStart) * 12 + (m - 1) + (inclusive ? 1 : 0)) / total) * 100;
  };

  const years: number[] = [];
  for (let y = axisStart; y <= axisEndYear; y += 1) years.push(y);

  const flights = [...roles].reverse();

  return (
    <section className="timeline" aria-labelledby="timeline-title">
      <div className="timeline-head">
        <h2 id="timeline-title" className="timeline-title">
          Career timeline
        </h2>
        <p className="timeline-note">Each bar is one role, from start to end date.</p>
      </div>

      <div className="tl-row tl-axis" aria-hidden="true">
        <div />
        <div className="tl-track">
          {years.map((y) => (
            <span key={y} className="tl-year" style={{ left: `${((y - axisStart) * 12 * 100) / total}%` }}>
              {y}
            </span>
          ))}
        </div>
      </div>

      <ol className="tl-list">
        {flights.map((r, i) => {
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
                {years.map((y) => (
                  <span
                    key={y}
                    className="tl-grid"
                    aria-hidden="true"
                    style={{ left: `${((y - axisStart) * 12 * 100) / total}%` }}
                  />
                ))}
                <span
                  className={`tl-bar${current ? ' is-current' : ''}`}
                  style={{ left: `${left}%`, width: `${right - left}%`, animationDelay: `${i * 90}ms` }}
                  aria-hidden="true"
                >
                  {current && <span className="tl-live" />}
                </span>
              </div>
            </li>
          );
        })}
        <li className="tl-row tl-degrees">
          <div className="tl-label">
            <span className="tl-company">Degrees</span>
            <span className="tl-dates">Graduation dates</span>
          </div>
          <div className="tl-track">
            {years.map((y) => (
              <span
                key={y}
                className="tl-grid"
                aria-hidden="true"
                style={{ left: `${((y - axisStart) * 12 * 100) / total}%` }}
              />
            ))}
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
    </section>
  );
}

/* ---------- sections ---------- */

function About() {
  return (
    <Section id="about" title="About">
      <p className="lede">{summary}</p>
      <dl className="focus">
        {focusAreas.map((f) => (
          <div key={f.title} className="focus-item">
            <dt>{f.title}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="roles">
        {roles.map((r) => (
          <article key={r.start} className="role">
            <div className="role-meta">
              <p className="role-dates">{formatRange(r.start, r.end)}</p>
              <p>{r.location}</p>
            </div>
            <div className="role-main">
              <h3 className="role-title">{r.title}</h3>
              <p className="role-company">
                {r.company}
                {r.companyNote && <span className="role-note"> ({r.companyNote})</span>}
              </p>
              <ul className="role-points">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ul className="tags" aria-label="Platforms and focus">
                {r.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Initiatives() {
  return (
    <Section id="projects" title="Projects and initiatives">
      <div className="initiatives">
        {initiatives.map((p) => (
          <div key={p.title} className="initiative">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group} className="skill-row">
            <dt>{s.group}</dt>
            <dd>
              <ul className="skill-list">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="degrees">
        {degrees.map((d) => (
          <div key={d.degree} className="degree">
            <div>
              <h3>{d.degree}</h3>
              <p>
                {d.school}, {d.location}
              </p>
            </div>
            <p className="degree-date">{formatMonth(d.date)}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-title" className="contact-title">
            Contact
          </h2>
          <p className="contact-text">Email is the quickest way to reach me.</p>
        </div>
        <div className="contact-body">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="contact-links">
            <li>
              <a href={profile.phoneHref}>
                <PhoneIcon />
                {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon />
                linkedin.com/in/abhishek-clinton
              </a>
            </li>
            <li>
              <a href={resumeHref} download="Abhishek_Clinton_Resume.pdf">
                <DownloadIcon />
                Download résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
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
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Initiatives />
        <Skills />
        <Education />
      </main>
      <Contact />
      <Footer />
    </>
  );
}
