import profilePhoto from "@/assets/profile-photo.jpg.asset.json";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  ListChecks,
  Mail,
  Menu,
  Monitor,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { resumeData } from "@/data/resume-data";
import {
  about,
  certificates,
  education,
  profile,
  projects,
  skills,
  type ProjectStatus,
  type ProjectVisualId,
  type SkillCategoryId,
} from "@/lib/portfolio-data";

const navItems = ["Home", "About", "Skills", "Projects", "Certificates", "Resume", "Contact"];

function SectionHeading({ kicker, title, action }: { kicker: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 sm:gap-6">
      <div>
        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
          <span className="h-px w-6 bg-primary" aria-hidden="true" /> {kicker}
        </p>
        <h2 className="font-display text-3xl font-extrabold tracking-normal text-foreground sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 80) {
        setActiveSection("home");
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 24) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) setActiveSection(lastSection.id);
        return;
      }

      // Highlight the section sitting just below the fixed 64px navbar
      const triggerY = scrollY + 140;
      let current = sections[0]?.id ?? "home";
      for (const section of sections) {
        if (section.offsetTop <= triggerY) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={() => setActiveSection("home")}
          className="inline-flex items-center gap-2.5 rounded-sm font-display text-base font-bold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Ayush Agarwal — back to top"
        >
          <span
            className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-hero text-xs font-extrabold text-primary"
            aria-hidden="true"
          >
            {profile.initials}
          </span>
          <span>
            {profile.name}
            <span className="text-primary">.</span>
          </span>
        </a>
        <nav className="hidden items-center gap-4 md:flex lg:gap-6" aria-label="Main navigation">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const isActive = activeSection === id;
            return (
              <a
                key={item}
                href={`#${id}`}
                onClick={() => setActiveSection(id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-sm py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[18px] h-0.5 bg-primary"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-background px-5 py-3 shadow-sm md:hidden"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const isActive = activeSection === id;
            return (
              <a
                key={item}
                href={`#${id}`}
                onClick={() => {
                  setActiveSection(id);
                  setOpen(false);
                }}
                aria-current={isActive ? "true" : undefined}
                className={`block border-b border-border/60 py-3 text-sm font-medium last:border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-hero pt-16"
    >
      <div className="relative mx-auto flex max-w-7xl flex-row items-end px-3.5 sm:px-8 lg:min-h-[680px] lg:h-[min(86svh,760px)] lg:flex-row lg:items-center">
        {/* Left column: editorial intro */}
        <div className="relative z-10 w-[58%] min-w-0 pt-5 pb-4 pr-2 sm:w-[56%] sm:py-10 sm:pr-4 lg:w-[52%] lg:py-16 lg:pr-10 reveal">
          <p className="mb-1 font-display text-xs font-medium text-muted-foreground sm:mb-2.5 sm:text-base lg:mb-3 lg:text-lg">
            Hello, I’m
          </p>
          <h1 className="font-display text-[clamp(1.5rem,6.8vw,3.1rem)] font-extrabold leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            {profile.name}
          </h1>
          <p className="mt-1.5 max-w-xl font-display text-xs font-semibold leading-snug text-primary sm:mt-3 sm:text-base lg:mt-4 lg:text-xl">
            {profile.role}
          </p>
          <p className="mt-2 max-w-lg text-[12px] leading-[1.45] text-muted-foreground sm:mt-4 sm:text-sm sm:leading-6 lg:mt-5 lg:text-[1.0625rem] lg:leading-7">
            {profile.intro}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-6 sm:gap-2.5 lg:mt-8 lg:gap-3 reveal reveal-delay">
            <Button
              asChild
              size="lg"
              className="h-8 gap-1.5 px-2.5 text-[11px] [&_svg]:size-3.5 sm:h-9 sm:gap-2 sm:px-3.5 sm:text-xs sm:[&_svg]:size-4 lg:h-10 lg:px-8 lg:text-sm"
            >
              <a href="#projects">
                View My Projects
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-8 gap-1.5 bg-white px-2.5 text-[11px] hover:bg-accent [&_svg]:size-3.5 sm:h-9 sm:gap-2 sm:px-3.5 sm:text-xs sm:[&_svg]:size-4 lg:h-10 lg:px-8 lg:text-sm"
            >
              <a
                href={profile.resume}
                download={resumeData.downloadFilename}
                aria-label={`Download Resume as ${resumeData.downloadFilename}`}
              >
                <Download aria-hidden="true" />
                Download Resume
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="h-8 gap-1.5 px-2.5 text-[11px] [&_svg]:size-3.5 sm:h-9 sm:gap-2 sm:px-3.5 sm:text-xs sm:[&_svg]:size-4 lg:h-10 lg:px-8 lg:text-sm"
            >
              <a href="#contact">
                <Mail aria-hidden="true" />
                Contact Me
              </a>
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-muted-foreground sm:mt-6 sm:gap-x-5 sm:text-sm lg:mt-9 lg:gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-1.5"
            >
              <Github className="size-3.5 sm:size-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-1.5"
            >
              <Linkedin className="size-3.5 sm:size-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1 rounded-sm font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-1.5"
            >
              <Mail className="size-3.5 sm:size-4" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        {/* Right side: original portrait integrated directly onto the hero canvas */}
        <div className="pointer-events-none relative z-0 -mr-3.5 flex w-[42%] shrink-0 items-end justify-end self-end select-none sm:-mr-8 sm:w-[44%] lg:static lg:mr-0 lg:mt-0 lg:w-auto lg:max-w-none lg:flex-1">
          <div className="flex w-full items-end justify-end lg:absolute lg:inset-y-0 lg:right-[-2%] lg:w-[50%] xl:right-0 xl:w-[50%]">
            <img
              src={profilePhoto.url}
              alt="Portrait of Ayush Agarwal"
              width={896}
              height={888}
              fetchPriority="high"
              className="block h-auto w-[162%] max-w-none shrink-0 translate-x-[15%] translate-y-[2.5%] object-contain object-bottom min-[360px]:w-[176%] min-[360px]:translate-x-[14%] sm:w-[138%] sm:translate-x-[11%] lg:h-[106%] lg:max-h-[820px] lg:w-auto lg:max-w-none lg:translate-x-0 lg:translate-y-[4%] xl:h-[116%] xl:max-h-[890px]"
            />
          </div>
        </div>

        <a
          href="#about"
          className="hidden items-center gap-2 rounded-sm text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:absolute lg:bottom-7 lg:left-8 lg:z-10 lg:inline-flex"
        >
          Scroll to explore
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-b border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <SectionHeading kicker="Profile" title="About me" />
            <div className="max-w-2xl space-y-5 text-base leading-8 text-muted-foreground sm:text-[1.0625rem]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-stage p-6 sm:p-8 lg:mt-2">
            <div className="flex items-start gap-4">
              <div
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
                aria-hidden="true"
              >
                <GraduationCap className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Education
                </p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground sm:text-xl">
                  {education.university}
                </h3>
                <p className="mt-1 text-sm font-medium text-foreground">{education.degree}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{education.specialization}</p>
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Duration</dt>
                <dd className="font-medium text-foreground sm:text-right">
                  {education.duration}
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    (Expected {education.expectedGraduation})
                  </span>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Current status</dt>
                <dd className="font-medium text-foreground sm:text-right">{education.status}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Location</dt>
                <dd className="font-medium text-foreground sm:text-right">{education.location}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

const skillIcons: Record<SkillCategoryId, typeof Code2> = {
  languages: Code2,
  database: Database,
  tools: Wrench,
  core: Layers,
  learning: BookOpen,
};

function Skills() {
  return (
    <section id="skills" className="border-b border-border bg-hero py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionHeading kicker="Toolkit" title="Technical Skills" />
          <p className="-mt-4 text-base leading-7 text-muted-foreground sm:text-[1.0625rem]">
            A collection of programming languages, tools and computer science concepts that form the
            foundation of my software development journey.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skills.map((group, index) => {
            const Icon = skillIcons[group.id];
            const isLearning = group.id === "learning";
            const colSpan = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <div
                key={group.id}
                className={`rounded-xl border border-border bg-white p-6 ${colSpan}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
                    aria-hidden="true"
                  >
                    <Icon className="size-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-foreground">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={
                        isLearning
                          ? "rounded-md border border-primary/20 bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground"
                          : "rounded-md border border-border bg-stage px-3 py-1.5 text-sm font-medium text-foreground"
                      }
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const projectIcons: Record<ProjectVisualId, typeof TrendingUp> = {
  stocks: TrendingUp,
  portfolio: Monitor,
  tasks: ListChecks,
};

const projectStatusStyles: Record<ProjectStatus, string> = {
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-800",
  "In Progress": "border-primary/20 bg-accent text-accent-foreground",
  Planned: "border-slate-200 bg-slate-100 text-slate-700",
};

function ProjectVisual({ type }: { type: ProjectVisualId }) {
  const Icon = projectIcons[type];
  return (
    <div
      className="flex aspect-[16/9] items-center justify-center border-b border-border bg-accent/60"
      aria-hidden="true"
    >
      <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-white text-primary">
        <Icon className="size-8" strokeWidth={1.6} />
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-b border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionHeading kicker="Selected Work" title="My Projects" />
          <p className="-mt-4 text-base leading-7 text-muted-foreground sm:text-[1.0625rem]">
            A collection of projects I have built and ideas I plan to develop as I strengthen my
            software development skills.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const isPlanned = project.status === "Planned";
            return (
              <article
                key={project.title}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-colors hover:border-primary/40"
              >
                <ProjectVisual type={project.visual} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${projectStatusStyles[project.status]}`}
                    >
                      {project.status}
                    </span>
                    {project.demo ? (
                      <span className="text-xs font-medium text-emerald-700">
                        Deployed &amp; Live
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3.5 font-display text-xl font-bold leading-snug text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                  <ul
                    className="mb-6 mt-5 flex flex-wrap gap-2"
                    aria-label={isPlanned ? "Proposed technologies" : "Technologies used"}
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex min-h-8 flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
                    {project.github ? (
                      <Button asChild variant="outline" size="sm" className="bg-white hover:bg-accent">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github aria-hidden="true" />
                          View on GitHub
                        </a>
                      </Button>
                    ) : null}
                    {project.demo ? (
                      <Button asChild variant="ghost" size="sm">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          Live Website
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </Button>
                    ) : null}
                    {project.deploymentNote ? (
                      <span className="text-xs font-medium text-muted-foreground">
                        {project.deploymentNote}
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Certificates() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(checkScroll) : null;
    resizeObserver?.observe(el);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      resizeObserver?.disconnect();
    };
  }, [checkScroll]);

  const scroll = (direction: -1 | 1) => {
    const el = rowRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    const styles = window.getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "24") || 24;
    const amount = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section id="certificates" className="border-b border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Continuous Learning"
          title="Certificates"
          action={
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll(-1)}
                disabled={!canScrollLeft}
                aria-label="Previous certificates"
                className="h-9 w-9 rounded-md border border-border bg-white text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll(1)}
                disabled={!canScrollRight}
                aria-label="Next certificates"
                className="h-9 w-9 rounded-md border border-border bg-white text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          }
        />

        <div
          ref={rowRef}
          className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto scroll-smooth py-1"
          role="region"
          aria-label="Certificates carousel"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              scroll(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              scroll(1);
            }
          }}
        >
          {certificates.map((certificate, index) => {
            const viewUrl = certificate.url?.trim();
            const verifyUrl = certificate.credentialUrl?.trim();
            const hasActions = Boolean(viewUrl || verifyUrl);
            const displayIndex = String(index + 1).padStart(2, "0");

            return (
              <article
                key={certificate.credentialId ?? `${certificate.organization}-${certificate.title}`}
                className="flex w-full shrink-0 snap-start flex-col rounded-xl border border-border bg-white p-6 transition-colors hover:border-primary/40 md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
                    aria-hidden="true"
                  >
                    <Award className="size-5" />
                  </span>
                  <span
                    className="font-display text-2xl font-bold leading-none text-muted-foreground/30"
                    aria-hidden="true"
                  >
                    {displayIndex}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold leading-snug text-foreground">
                  {certificate.title}
                </h3>
                <p className="mb-6 mt-2 text-sm text-muted-foreground">
                  {certificate.organization} · {certificate.date}
                </p>

                {hasActions && (
                  <div className="mt-auto flex min-h-8 flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                    {viewUrl ? (
                      <Button asChild variant="outline" size="sm" className="bg-white hover:bg-accent">
                        <a
                          href={viewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${certificate.title} certificate (opens in a new tab)`}
                        >
                          View Certificate
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </Button>
                    ) : null}
                    {verifyUrl ? (
                      <a
                        href={verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${certificate.title} credential (opens in a new tab)`}
                        className="inline-flex items-center gap-1 rounded-sm text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        Verify Credential
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="border-b border-border bg-hero py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="max-w-xl">
            <SectionHeading kicker="Resume" title="My Resume" />
            <p className="-mt-4 text-base leading-7 text-muted-foreground sm:text-[1.0625rem]">
              {resumeData.sectionDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto sm:min-w-[172px]">
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Resume PDF (opens in a new tab)"
                >
                  <FileText aria-hidden="true" />
                  View Resume
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full bg-white hover:bg-accent sm:w-auto sm:min-w-[188px]"
              >
                <a
                  href={profile.resume}
                  download={resumeData.downloadFilename}
                  aria-label={`Download Resume as ${resumeData.downloadFilename}`}
                >
                  <Download aria-hidden="true" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>

          <article
            aria-label="Resume preview"
            className="rounded-xl border border-border bg-white p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
                aria-hidden="true"
              >
                <FileText className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                  {resumeData.fullName}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">{resumeData.title}</p>
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Education</dt>
                <dd className="font-medium text-foreground sm:text-right">
                  {resumeData.education.university}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Degree</dt>
                <dd className="font-medium text-foreground sm:text-right">
                  {resumeData.education.degree}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Duration</dt>
                <dd className="font-medium text-foreground sm:text-right">
                  {resumeData.education.duration}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Location</dt>
                <dd className="font-medium text-foreground sm:text-right">
                  {resumeData.location}
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Highlights
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {resumeData.previewHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-stage px-3.5 py-2.5 text-sm font-medium text-foreground"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; mailto link remains active.
    }
  };

  const linkedinHandle = profile.linkedin.replace(/^https?:\/\/(www\.)?/, "");
  const githubHandle = profile.github.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionHeading kicker="Contact" title="Get in Touch" />
          <p className="-mt-4 text-base leading-7 text-muted-foreground sm:text-[1.0625rem]">
            I’m open to software development internship opportunities, project discussions, and
            connecting with fellow developers. Feel free to reach out by email or connect on
            LinkedIn and GitHub.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <article className="flex h-full flex-col rounded-xl border border-border bg-white p-6 transition-colors hover:border-primary/40">
            <div className="flex items-start justify-between gap-3">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
                aria-hidden="true"
              >
                <Mail className="size-5" />
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-primary" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <h3 className="mt-5 font-display text-base font-bold text-foreground">Email</h3>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1.5 break-all text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {profile.email}
            </a>
            <div className="mt-auto pt-5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Send an email
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn profile in a new tab"
            className="group flex h-full flex-col rounded-xl border border-border bg-white p-6 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
                aria-hidden="true"
              >
                <Linkedin className="size-5" />
              </span>
              <ArrowUpRight
                className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-5 font-display text-base font-bold text-foreground">LinkedIn</h3>
            <p className="mt-1.5 break-all text-sm font-medium text-muted-foreground">
              {linkedinHandle}
            </p>
            <span className="mt-auto pt-5 text-xs font-semibold text-primary group-hover:underline">
              Connect on LinkedIn
            </span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile in a new tab"
            className="group flex h-full flex-col rounded-xl border border-border bg-white p-6 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary"
                aria-hidden="true"
              >
                <Github className="size-5" />
              </span>
              <ArrowUpRight
                className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-5 font-display text-base font-bold text-foreground">GitHub</h3>
            <p className="mt-1.5 break-all text-sm font-medium text-muted-foreground">
              {githubHandle}
            </p>
            <span className="mt-auto pt-5 text-xs font-semibold text-primary group-hover:underline">
              View repositories
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();
  const footerNavItems = navItems.filter((item) => item !== "Home");

  return (
    <footer className="border-t border-border bg-stage py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-foreground transition-colors hover:text-primary"
              aria-label={`${profile.name} — back to top`}
            >
              <span
                className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-white text-xs font-extrabold text-primary"
                aria-hidden="true"
              >
                {profile.initials}
              </span>
              <span>
                {profile.name}
                <span className="text-primary">.</span>
              </span>
            </a>
            <p className="mt-2.5 text-sm text-muted-foreground">{profile.role}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNavItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github className="size-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Linkedin className="size-3.5" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Portfolio() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content"><Hero /><About /><Skills /><Projects /><Certificates /><Resume /><Contact /></main>
      <Footer />
    </div>
  );
}