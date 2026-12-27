import profilePhoto from "@/assets/profile-photo.jpg.asset.json";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Braces,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Send,
  Terminal,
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
  skills,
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

function Hero() {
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
            <Button asChild variant="outline" size="lg" className="bg-white hover:bg-accent">
              <a href={profile.resume} download>
                <Download aria-hidden="true" />
                Download Resume
              </a>
            </Button>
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

function ProjectVisual({ type, number }: { type: string; number: string }) {
  const Icon = type === "database" ? Database : type === "terminal" ? Terminal : Braces;
  return (
    <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-secondary">
      <div className="absolute inset-0 cinematic-grid opacity-50" />
      <div className="absolute left-5 top-5 text-xs font-bold text-muted-foreground">CONCEPT / {number}</div>
      <Icon className="relative size-16 text-primary transition-transform duration-500 group-hover:scale-110" strokeWidth={1.4} />
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
    </div>
  );
}

function Projects() {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => rowRef.current?.scrollBy({ left: direction * 380, behavior: "smooth" });
  return (
    <section id="projects" className="border-b border-border bg-stage py-20 sm:py-28">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker="Selected work" title="Projects in progress" action={<div className="hidden gap-2 sm:flex"><Button variant="outline" size="icon" onClick={() => scroll(-1)} aria-label="Previous projects"><ArrowLeft /></Button><Button variant="outline" size="icon" onClick={() => scroll(1)} aria-label="Next projects"><ArrowRight /></Button></div>} />
        <div ref={rowRef} className="no-scrollbar edge-fade flex snap-x gap-4 overflow-x-auto px-[2px] py-2">
          {projects.map((project) => (
            <article key={project.title} className="group w-[84vw] max-w-[390px] shrink-0 snap-start overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/60">
              <ProjectVisual type={project.visual} number={project.number} />
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-foreground">{project.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="border border-border bg-secondary px-2 py-1 text-[11px] font-semibold text-secondary-foreground">{tech}</span>)}</div>
                <div className="mt-6 flex gap-3">
                  <Button asChild variant="secondary" size="sm"><a href={project.github} target="_blank" rel="noreferrer"><Github /> GitHub</a></Button>
                  {project.demo && <Button asChild variant="outline" size="sm"><a href={project.demo}><ArrowUpRight /> Live demo</a></Button>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Placeholder concepts — replace these with your own work when ready.</p>
      </div>
    </section>
  );
}

function Certificates() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 2);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (direction: number) => {
    const el = rowRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    const amount = card ? card.clientWidth + 16 : 380;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section id="certificates" className="border-b border-border py-20 sm:py-28">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Continuous learning"
          title="Certificates"
          action={
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll(-1)}
                disabled={!canScrollLeft}
                aria-label="Previous certificates"
                className="h-9 w-9 rounded-md border border-border bg-background/80 text-foreground transition-all hover:bg-accent disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scroll(1)}
                disabled={!canScrollRight}
                aria-label="Next certificates"
                className="h-9 w-9 rounded-md border border-border bg-background/80 text-foreground transition-all hover:bg-accent disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowRight className="size-4" />
              </Button>
            </div>
          }
        />
        <div ref={rowRef} className="no-scrollbar flex snap-x scroll-smooth gap-4 overflow-x-auto pb-3">
          {certificates.map((certificate, index) => (
            <article key={index} className="w-[78vw] max-w-sm shrink-0 snap-start border border-border bg-card p-6 transition-colors hover:border-primary/60">
              <div className="mb-10 flex items-center justify-between"><Award className="size-8 text-primary" /><span className="text-5xl font-extrabold text-muted/50">0{index + 1}</span></div>
              <h3 className="font-display text-lg font-bold text-foreground">{certificate.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{certificate.organization} · {certificate.date}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                {certificate.url ? (
                  <Button asChild variant="ghost" size="sm" className="px-0">
                    <a href={certificate.url} target="_blank" rel="noreferrer">
                      View certificate <ArrowUpRight />
                    </a>
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" className="px-0" disabled>
                    View certificate <ArrowUpRight />
                  </Button>
                )}
                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
                  >
                    Verify Credential <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Certificate details and links are intentionally left as placeholders.</p>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section id="resume" className="border-b border-border bg-stage py-20 sm:py-28">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker="At a glance" title="Resume" />
        <div className="grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-primary p-7 sm:p-10">
            <BookOpen className="size-9 text-primary-foreground" />
            <h3 className="mt-10 font-display text-3xl font-extrabold text-primary-foreground">Ready to learn.<br />Ready to build.</h3>
            <p className="mt-5 text-sm leading-6 text-primary-foreground/80">Second-year Computer Science student seeking opportunities to learn from real teams and contribute to practical projects.</p>
            <Button asChild variant="secondary" size="lg" className="mt-8"><a href={profile.resume} download><Download /> Download resume</a></Button>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-2">
            {[
              ["Education", "BTech in Computer Science, currently in second year."],
              ["Technical skills", "C, C++, Java, Python, MySQL, HTML, CSS, JavaScript, Git and GitHub."],
              ["Projects", "Beginner-friendly practical project placeholders, ready for your real work."],
              ["Certifications", "A dedicated area ready for your verified course certificates."],
            ].map(([title, text], index) => (
              <div key={title} className="bg-card p-7 sm:p-8"><span className="text-xs font-bold text-primary">0{index + 1}</span><h3 className="mt-5 font-display text-lg font-bold text-foreground">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></div>
            ))}
          </div>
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
      <footer className="border-t border-border py-8"><div className="relative z-[2] mx-auto flex max-w-7xl flex-col gap-3 px-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© 2026 {profile.name}. Built for what’s next.</span><a href="#home" className="flex items-center gap-2 transition-colors hover:text-foreground">BACK TO TOP <ArrowUpRight className="size-3" /></a></div></footer>
    </div>
  );
}