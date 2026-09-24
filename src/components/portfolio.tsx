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
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Play,
  Send,
  Terminal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { certificates, profile, projects, skills } from "@/lib/portfolio-data";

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
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-display text-lg font-extrabold tracking-normal text-foreground" aria-label="Portfolio home">
          PORT<span className="text-primary">FOLIO</span><span className="text-muted-foreground">.</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground">
              {item}
            </a>
          ))}
        </nav>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-4 md:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3 text-sm font-semibold text-muted-foreground last:border-0 hover:text-foreground">
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="cinematic-grid relative flex min-h-[92vh] items-end overflow-hidden border-b border-border pt-28">
      {/* Dark cinematic background with subtle red/primary glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_42%,color-mix(in_oklab,var(--color-primary)_24%,transparent),transparent_52%),linear-gradient(to_top,var(--color-background)_0%,transparent_50%)]" />
      <div className="pointer-events-none absolute right-[10%] top-[18%] h-[500px] w-[500px] rounded-full bg-primary/20 blur-[110px]" />

      {/* Full-bleed Profile Photo on the Right matching the original layout */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-0 flex items-end justify-end select-none overflow-hidden opacity-40 sm:opacity-85 lg:opacity-100 sm:right-[2%] lg:right-[4%] xl:right-[8%] 2xl:right-[12%]"
        aria-hidden
      >
        <img
          src={profilePhoto.url}
          alt="Ayush Agarwal"
          className="h-[95vh] sm:h-[110%] lg:h-[125%] max-h-[1050px] w-auto max-w-none object-contain object-bottom filter contrast-[1.04] brightness-[0.98]"
        />
      </div>

      {/* Subtle smooth dark gradient on the left providing clean, shaded readability for hero text */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-background via-background/90 to-transparent sm:w-4/5 lg:w-3/5" />

      {/* Hero content on the left */}
      <div className="relative z-[2] mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:pb-24">
        <div className="max-w-3xl reveal">
          <div className="mb-6 inline-flex items-center gap-2 border border-border bg-elevated/80 px-3 py-2 text-xs font-semibold text-muted-foreground">
            <span className="size-2 bg-primary" /> OPEN TO INTERNSHIP OPPORTUNITIES
          </div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">HELLO, I’M</p>
          <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-normal text-foreground sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl font-display text-xl font-semibold leading-snug text-foreground sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 reveal reveal-delay">
            <Button asChild size="lg">
              <a href="#projects">
                <Play className="fill-current" /> View My Projects
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={profile.resume} download>
                <Download /> Download Resume
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">
                <Mail /> Contact Me
              </a>
            </Button>
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-5 right-8 hidden items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground sm:flex"
        >
          SCROLL TO EXPLORE <ArrowDown className="size-4" />
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-b border-border bg-stage py-20 sm:py-28">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker="Profile" title="About me" />
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="max-w-3xl font-display text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl">
              I’m building a strong foundation in computer science—one practical project at a time.
            </p>
            <div className="mt-7 grid gap-5 text-base leading-7 text-muted-foreground sm:grid-cols-2">
              <p>I’m currently in the second year of my BTech in Computer Science, exploring software development and the web.</p>
              <p>As a beginner programmer, I’m focused on applying what I learn, solving real problems, and improving through hands-on work.</p>
            </div>
          </div>
          <div className="border-l-2 border-primary bg-elevated p-6">
            <div className="flex items-start gap-4">
              <GraduationCap className="mt-1 size-7 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Education</p>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">Bachelor of Technology</h3>
                <p className="mt-1 text-sm text-foreground">Computer Science & Engineering</p>
                <p className="mt-4 text-sm text-muted-foreground">Your College / University</p>
                <p className="mt-1 text-sm text-muted-foreground">2nd Year · Dates to be added</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-b border-border py-20 sm:py-28">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading kicker="Toolkit" title="Skills I’m learning" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill) => (
            <article key={skill.name} className="group relative min-h-36 overflow-hidden border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/70 hover:bg-elevated">
              <span className="font-display text-3xl font-extrabold text-muted-foreground/30 transition-colors group-hover:text-primary/40">{skill.mark}</span>
              <div className="absolute inset-x-5 bottom-5">
                <h3 className="font-display text-lg font-bold text-foreground">{skill.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{skill.group}</p>
              </div>
            </article>
          ))}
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
      <Header />
      <main><Hero /><About /><Skills /><Projects /><Certificates /><Resume /><Contact /></main>
      <footer className="border-t border-border py-8"><div className="relative z-[2] mx-auto flex max-w-7xl flex-col gap-3 px-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© 2026 {profile.name}. Built for what’s next.</span><a href="#home" className="flex items-center gap-2 transition-colors hover:text-foreground">BACK TO TOP <ArrowUpRight className="size-3" /></a></div></footer>
    </div>
  );
}