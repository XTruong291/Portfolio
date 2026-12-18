import { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Code2,
  Terminal,
} from "lucide-react";
import {
  AnimatedText,
  ContactButton,
  FadeIn,
  Magnet,
  ProjectCard,
} from "./components";
import { profile, projects, skills, type Locale } from "./data";
import { translations } from "./i18n";

const decorations = [
  ["moon_icon.11395d36.png", "moon"],
  ["p59_1.4659672e.png", "knot"],
  ["lego_icon-1.703bb594.png", "lego"],
  ["Group_134-1.2e04f3ce.png", "orbit"],
];
function Decoration({
  file,
  name,
  index,
}: {
  file: string;
  name: string;
  index: number;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <FadeIn
      className={`decoration decoration-${index}`}
      delay={index * 0.1}
      x={index < 2 ? -80 : 80}
      y={0}
    >
      <img
        src={
          failed
            ? `/images/${name}.svg`
            : `https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/${file}`
        }
        onError={() => setFailed(true)}
        alt=""
        loading="lazy"
        width="210"
        height="210"
      />
    </FadeIn>
  );
}

function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const reduced = useReducedMotion();
  const right = useTransform(scrollYProgress, [0, 1], [-520, -120]);
  const left = useTransform(scrollYProgress, [0, 1], [-120, -520]);
  return (
    <section className="marquee" ref={ref} aria-hidden="true">
      {[0, 1].map((row) => (
        <motion.div
          className="marquee-row"
          key={row}
          style={{ x: reduced ? -120 : row === 0 ? right : left }}
        >
          {Array.from({ length: 4 }, () =>
            row === 0
              ? ["commerce", "rag-detail", "dev"]
              : ["rag", "dev-detail", "commerce-stats"],
          )
            .flat()
            .map((image, i) => (
              <img
                src={`/images/${image}.svg`}
                key={`${image}-${i}`}
                alt=""
                loading="lazy"
                width="420"
                height="270"
              />
            ))}
        </motion.div>
      ))}
    </section>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      return localStorage.getItem("portfolio-language") === "vi" ? "vi" : "en";
    } catch {
      return "en";
    }
  });
  const t = translations[locale];
  const projectsRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: projectsRef,
    offset: ["start start", "end end"],
  });
  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem("portfolio-language", locale);
    } catch {
      /* The language still works when storage is unavailable. */
    }
  }, [locale]);
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-wrapper" id="top">
        <a className="skip-link" href="#main">
          {t.skip}
        </a>
        <header className="hero">
          <FadeIn y={-20}>
            <nav
              className="nav"
              aria-label={
                locale === "en" ? "Main navigation" : "Điều hướng chính"
              }
            >
              <a className="brand" href="#top" aria-label={profile.name}>
                nxt<span>®</span>
              </a>
              <div className="nav-links">
                {(["projects", "about", "skills", "contact"] as const).map(
                  (id) => (
                    <a href={`#${id}`} key={id}>
                      {t[id]}
                    </a>
                  ),
                )}
              </div>
              <div
                className="locale-control"
                aria-label={locale === "en" ? "Language" : "Ngôn ngữ"}
              >
                {(["en", "vi"] as const).map((lang) => (
                  <button
                    key={lang}
                    lang={lang}
                    aria-pressed={locale === lang}
                    onClick={() => setLocale(lang)}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </nav>
          </FadeIn>
          <div className="hero-body">
            <FadeIn delay={0.15} y={40}>
              <h1
                className={`hero-heading ${locale === "vi" ? "hero-vietnamese" : ""}`}
              >
                {t.greeting}
                <span className="heading-period">.</span>
              </h1>
            </FadeIn>
            <div className="hero-under-heading">
              <span>
                <span className="status-dot" />
                SOFTWARE DEVELOPER
              </span>
              <span>REACT / FASTAPI / RAG</span>
            </div>
            <div className="hero-art">
              <FadeIn delay={0.6}>
                <Magnet>
                  <div className="code-art" aria-hidden="true">
                    <div className="art-orbit orbit-one" />
                    <div className="art-orbit orbit-two" />
                    <div className="code-window">
                      <div className="window-bar">
                        <span />
                        <span />
                        <span />
                        <i>hello_world.tsx</i>
                        <Code2 size={15} />
                      </div>
                      <div className="code-content">
                        <span className="code-comment">
                          // a little about what I do
                        </span>
                        <p>
                          <b>const</b> developer <em>=</em> {"{"}
                        </p>
                        <p className="indent">
                          name: <strong>'Trường'</strong>,
                        </p>
                        <p className="indent">
                          stack: [<strong>'React'</strong>,{" "}
                          <strong>'FastAPI'</strong>],
                        </p>
                        <p className="indent">
                          curiosity: <strong>Infinity</strong>,
                        </p>
                        <p className="indent">
                          building: <strong>'something meaningful'</strong>
                        </p>
                        <p>{"}"};</p>
                        <p className="code-return">
                          <b>return</b> ideas.<em>map</em>(build);
                          <span className="cursor" />
                        </p>
                      </div>
                      <div className="window-bottom">
                        <span>
                          <span className="status-dot" />
                          main*
                        </span>
                        <span>TypeScript · UTF-8</span>
                      </div>
                    </div>
                    <div className="floating-tag tag-react">
                      ✳ <span>React</span>
                    </div>
                    <div className="floating-tag tag-api">
                      <Terminal size={17} />
                      <span>FastAPI</span>
                    </div>
                    <div className="art-spark">✦</div>
                  </div>
                </Magnet>
              </FadeIn>
            </div>
            <div className="hero-bottom">
              <FadeIn delay={0.35}>
                <p className="hero-intro">{t.intro}</p>
                <p className="hero-name">
                  {profile.name}
                  <span>{t.location}</span>
                </p>
              </FadeIn>
              <FadeIn className="hero-ctas" delay={0.5}>
                <a className="button button-gradient" href="#projects">
                  {t.view}
                  <ArrowDownRight size={18} />
                </a>
                <a className="cv-link" href={profile.cv} download>
                  <Download size={16} />
                  {t.download}
                </a>
              </FadeIn>
            </div>
          </div>
          <div className="hero-footnote">
            <span>PORTFOLIO / {new Date().getFullYear()}</span>
            <a href="#projects">
              {t.scroll}
              <ArrowDown size={12} />
            </a>
            <span>{t.makeReal}</span>
          </div>
        </header>
        <main id="main">
          <Marquee />
          <section
            id="projects"
            ref={projectsRef}
            className="projects section-pad"
          >
            <FadeIn>
              <div className="section-kicker">
                <span>{t.selected}</span>
                <ArrowDownRight size={24} />
              </div>
              <h2 className="section-heading hero-heading">
                {t.projectsHeading}
              </h2>
              {/* <p className="section-subtitle">{t.projectIntro}</p> */}
            </FadeIn>
            <div className="project-list">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  locale={locale}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </section>
          <section id="about" className="about section-pad">
            {decorations.map(([file, name], index) => (
              <Decoration key={name} file={file} name={name} index={index} />
            ))}
            <div className="about-center">
              <FadeIn>
                <span className="eyebrow">{t.about} / NXT</span>
                <h2 className="section-heading hero-heading">
                  {t.aboutHeading}
                </h2>
              </FadeIn>
              <AnimatedText key={locale} text={t.aboutText} />
              <ContactButton>{t.contactButton}</ContactButton>
            </div>
            <div className="about-details">
              <FadeIn>
                <span className="eyebrow">{t.experience}</span>
                <h3>{t.internship}</h3>
                <span className="detail-muted">{t.company}</span>
                <p>{t.experienceText}</p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <span className="eyebrow">{t.education}</span>
                <h3>{t.university}</h3>
                <span className="detail-muted">{t.degree}</span>
                <p>{t.ielts}</p>
                <p>{t.aptech}</p>
              </FadeIn>
            </div>
          </section>
          <section id="skills" className="skills section-pad">
            <FadeIn>
              <div className="section-kicker">
                <span>{t.toolkit}</span>
                <Code2 size={24} />
              </div>
              <h2 className="section-heading">{t.skillsHeading}</h2>
            </FadeIn>
            <div className="skill-list">
              {skills.map((skill, i) => (
                <FadeIn key={skill.title} delay={i * 0.08}>
                  <div className="skill-row">
                    <span className="skill-number">0{i + 1}</span>
                    <div>
                      <h3>
                        {locale === "vi"
                          ? ((
                              {
                                Databases: "Cơ sở dữ liệu",
                                "Tools & Practices": "Công cụ & phương pháp",
                              } as Record<string, string>
                            )[skill.title] ?? skill.title)
                          : skill.title}
                      </h3>
                      <p>{skill.description[locale]}</p>
                    </div>
                    <span className="skill-tools">{skill.tools}</span>
                    <ArrowUpRight className="skill-arrow" size={25} />
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
          <section id="contact" className="contact section-pad">
            <FadeIn>
              <div className="section-kicker">
                <span>
                  <span className="status-dot" />
                  {t.contactEyebrow}
                </span>
                <span>{t.talk}</span>
              </div>
              <h2 className="section-heading hero-heading">
                {t.contactHeading}
              </h2>
              <div className="contact-bottom">
                <a className="email-link" href={`mailto:${profile.email}`}>
                  {profile.email}
                  <ArrowUpRight />
                </a>
                <ContactButton>{t.contactButton}</ContactButton>
              </div>
              <div className="contact-links">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={16} />
                  GitHub
                  <ArrowUpRight size={14} />
                </a>
                <a href={profile.cv} download>
                  <Download size={16} />
                  {t.download}
                </a>
              </div>
            </FadeIn>
          </section>
        </main>
        <footer className="footer">
          <a href="#top" className="brand">
            nxt<span>®</span>
          </a>
          <p>
            © {new Date().getFullYear()} {profile.name}.<span>{t.footer}</span>
          </p>
          <a href="#top">
            {t.back}
            <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
