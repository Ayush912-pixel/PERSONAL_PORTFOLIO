import profilePhoto from "@/assets/profile-photo.jpg.asset.json";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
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
  Send,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  about,
  certificates,
  education,
  profile,
  projects,
  resume,
  skills,
  type ProjectStatus,
  type ProjectVisualId,
  type SkillCategoryId,
} from "@/lib/portfolio-data";

const navItems = ["Home", "About", "Skills", "Projects", "Certificates", "Resume", "Contact"];

function SectionHeading({ kicker, title, action }: { kicker: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6">
      <div>
        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
          <span className="h-px w-6 bg-primary" /> {kicker}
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
          className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-foreground transition-colors hover:text-primary"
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
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const isActive = activeSection === id;
            return (
              <a
                key={item}
                href={`#${id}`}
                onClick={() => setActiveSection(id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${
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
                className={`block border-b border-border/60 py-3 text-sm font-medium last:border-0 ${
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

function useResumeAvailability(url: string): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function checkResume() {
      try {
        const response = await fetch(url, {
          method: "HEAD",
          signal: controller.signal,
        });
        const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
        // Verify the server returned a real PDF rather than an HTML fallback page.
        if (response.ok && contentType.includes("application/pdf")) {
          setAvailable(true);
        }
      } catch {
        // Leave disabled when the file is missing or the request is aborted.
      }
    }

    void checkResume();
    return () => controller.abort();
  }, [url]);

  return available;
}

function Hero({ isResumeAvailable }: { isResumeAvailable: boolean }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-hero pt-16"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col px-5 sm:px-8 lg:min-h-[680px] lg:h-[min(86svh,760px)] lg:flex-row lg:items-center">
        {/* Left column: editorial intro */}
        <div className="relative z-10 w-full pt-12 pb-6 sm:pt-16 lg:w-[52%] lg:py-16 lg:pr-10 reveal">
          <p className="mb-3 font-display text-base font-medium text-muted-foreground sm:text-lg">
            Hello, I’m
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.03] tracking-tight text-foreground sm:text-6xl xl:text-[4.25rem]">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-xl font-display text-lg font-semibold leading-snug text-primary sm:text-xl">
            {profile.role}
          </p>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-[1.0625rem]">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 reveal reveal-delay">
            <Button asChild size="lg">
              <a href="#projects">
                View My Projects
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            {isResumeAvailable ? (
              <Button asChild variant="outline" size="lg" className="bg-white hover:bg-accent">
                <a href={resume.fileUrl} download={resume.downloadFilename}>
                  <Download aria-hidden="true" />
                  Download Resume
                </a>
              </Button>
            ) : (
              <Button
                variant="outline"
                size="lg"
                disabled
                title="Resume PDF coming soon"
                aria-label="Download Resume (PDF coming soon)"
                className="bg-white"
              >
                <Download aria-hidden="true" />
                Download Resume
              </Button>
            )}
            <Button asChild variant="ghost" size="lg">
              <a href="#contact">
                <Mail aria-hidden="true" />
                Contact Me
              </a>
            </Button>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary"
            >
              <Github className="size-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary"
            >
              <Linkedin className="size-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        {/* Right side: original portrait integrated directly onto the hero canvas */}
        <div className="pointer-events-none relative z-0 mx-auto -mt-12 w-full max-w-[380px] select-none sm:-mt-16 sm:max-w-[440px] lg:static lg:mt-0 lg:max-w-none lg:flex-1">
          <div className="flex items-end justify-center lg:absolute lg:inset-y-0 lg:right-[-2%] lg:w-[50%] xl:right-0 xl:w-[50%]">
            <img
              src={profilePhoto.url}
              alt="Portrait of Ayush Agarwal"
              width={896}
              height={888}
              fetchPriority="high"
              className="block h-auto w-full max-w-[460px] object-contain object-bottom lg:h-[106%] lg:max-h-[820px] lg:w-auto lg:max-w-none lg:translate-y-[4%] xl:h-[116%] xl:max-h-[890px]"
            />
          </div>
        </div>

        <a
          href="#about"
          className="hidden items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary lg:absolute lg:bottom-7 lg:left-8 lg:z-10 lg:inline-flex"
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
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${projectStatusStyles[project.status]}`}
                    >
                      {project.status}
                    </span>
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
                          Live Demo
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

function Resume({ isResumeAvailable }: { isResumeAvailable: boolean }) {
  const { preview } = resume;

  return (
    <section id="resume" className="border-b border-border bg-hero py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="max-w-xl">
            <SectionHeading kicker="Resume" title="My Resume" />
            <p className="-mt-4 text-base leading-7 text-muted-foreground sm:text-[1.0625rem]">
              {resume.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {isResumeAvailable ? (
                <>
                  <Button asChild size="lg" className="min-w-[172px]">
                    <a
                      href={resume.fileUrl}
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
                    className="min-w-[188px] bg-white hover:bg-accent"
                  >
                    <a
                      href={resume.fileUrl}
                      download={resume.downloadFilename}
                      aria-label={`Download Resume as ${resume.downloadFilename}`}
                    >
                      <Download aria-hidden="true" />
                      Download Resume
                    </a>
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="lg"
                    disabled
                    aria-label="View Resume (PDF coming soon)"
                    className="min-w-[172px]"
                  >
                    <FileText aria-hidden="true" />
                    View Resume
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    disabled
                    aria-label="Download Resume (PDF coming soon)"
                    className="min-w-[188px] bg-white"
                  >
                    <Download aria-hidden="true" />
                    Download Resume
                  </Button>
                </>
              )}
            </div>

            {!isResumeAvailable && (
              <p className="mt-4 text-sm text-muted-foreground">Resume PDF coming soon.</p>
            )}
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
                  {preview.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">{preview.role}</p>
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Education</dt>
                <dd className="font-medium text-foreground sm:text-right">{preview.education}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Degree</dt>
                <dd className="font-medium text-foreground sm:text-right">{preview.degree}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Duration</dt>
                <dd className="font-medium text-foreground sm:text-right">{preview.duration}</dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-muted-foreground">Location</dt>
                <dd className="font-medium text-foreground sm:text-right">{preview.location}</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Highlights
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {preview.highlights.map((item) => (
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
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${String(form.get("name") || "a visitor")}`);
    const body = encodeURIComponent(`${String(form.get("message") || "")}\n\nFrom: ${String(form.get("email") || "")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker="Let’s connect" title="Start a conversation" />
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="max-w-md text-base leading-7 text-muted-foreground">Have an internship opportunity, a project idea, or useful feedback? I’d be glad to hear from you.</p>
            <div className="mt-8 space-y-3">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-4 border-b border-border py-4 text-sm text-foreground transition-colors hover:text-primary"><Mail className="size-5" /> {profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 border-b border-border py-4 text-sm text-foreground transition-colors hover:text-primary"><Linkedin className="size-5" /> LinkedIn profile <ArrowUpRight className="ml-auto size-4" /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 border-b border-border py-4 text-sm text-foreground transition-colors hover:text-primary"><Github className="size-5" /> GitHub profile <ArrowUpRight className="ml-auto size-4" /></a>
            </div>
          </div>
          <form onSubmit={submit} className="grid gap-4 bg-card p-6 sm:grid-cols-2 sm:p-8">
            <label className="text-xs font-bold text-muted-foreground">YOUR NAME<Input name="name" required placeholder="Enter your name" className="mt-2 h-11 bg-background" /></label>
            <label className="text-xs font-bold text-muted-foreground">YOUR EMAIL<Input name="email" type="email" required placeholder="you@example.com" className="mt-2 h-11 bg-background" /></label>
            <label className="text-xs font-bold text-muted-foreground sm:col-span-2">MESSAGE<Textarea name="message" required placeholder="Write your message..." className="mt-2 min-h-32 bg-background" /></label>
            <Button type="submit" size="lg" className="sm:col-span-2 sm:justify-self-start"><Send /> Send message</Button>
          </form>
        </div>
      </div>
    </section>
  );
}


export function Portfolio() {
  const isResumeAvailable = useResumeAvailability(resume.fileUrl);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content"><Hero isResumeAvailable={isResumeAvailable} /><About /><Skills /><Projects /><Certificates /><Resume isResumeAvailable={isResumeAvailable} /><Contact /></main>
      <footer className="border-t border-border py-8"><div className="relative z-[2] mx-auto flex max-w-7xl flex-col gap-3 px-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© 2026 {profile.name}. Built for what’s next.</span><a href="#home" className="flex items-center gap-2 transition-colors hover:text-foreground">BACK TO TOP <ArrowUpRight className="size-3" /></a></div></footer>
    </div>
  );
}