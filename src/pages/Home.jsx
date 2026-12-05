import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import avatar from "@/Assets/avatar.jpeg";
import { LINKEDIN, PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { BLOGS } from "@/data/blogs";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/Section";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsGrid from "@/components/SkillsGrid";
import SocialLinks from "@/components/SocialLinks";

const STATS = [
  { value: "2+", label: "Years of experience" },
  { value: "200K+", label: "Users served by my work" },
  { value: `${PROJECTS.length}`, label: "Projects shipped" },
  { value: `${BLOGS.length}`, label: "Articles written" },
];

function Hero() {
  const { currentCompany } = PROFILE;

  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-12rem] h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px] dark:bg-brand/15"
        aria-hidden="true"
      />

      <div className="container-page relative pb-20 pt-16 sm:pb-28 sm:pt-24">
        <Reveal className="flex flex-wrap items-center gap-3">
          <img
            src={avatar}
            alt="Aryan Kumar"
            className="h-11 w-11 rounded-full object-cover ring-2 ring-background shadow-md"
          />
          <a
            href={currentCompany.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex max-w-full items-center gap-2 rounded-full border bg-background/70 py-1.5 pl-3 pr-3.5 text-[13px] text-muted-foreground backdrop-blur transition-colors hover:border-foreground/20 hover:text-foreground"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="truncate">
              <span className="hidden sm:inline">{PROFILE.role} at </span>
              <span className="sm:hidden">Now at </span>
              <span className="font-medium text-foreground">{currentCompany.name}</span>
            </span>
            <FiArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-8 max-w-4xl text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Building{" "}
            <span className="font-serif font-normal italic text-brand">
              AI‑powered
            </span>{" "}
            products for the web.
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            I'm Aryan, a full stack engineer with 2+ years of experience shipping
            production apps with React, Next.js, Node.js and MongoDB, and
            bringing LLMs like OpenAI, Claude and Gemini into real products.
          </p>
        </Reveal>

        <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link to="/project">
              View my work <FiArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={PROFILE.resume.download} target="_blank" rel="noopener noreferrer">
              <FiDownload /> Download CV
            </a>
          </Button>
          <SocialLinks className="ml-1" />
        </Reveal>

        <Reveal
          delay={320}
          as="dl"
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:mt-20 md:grid-cols-4"
        >
          {STATS.map(({ value, label }) => (
            <div key={label} className="bg-background p-5 sm:p-6">
              <dt className="sr-only">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <Section className="pt-8">
      <Reveal className="relative overflow-hidden rounded-3xl border bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-56 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[100px]"
          aria-hidden="true"
        />
        <p className="eyebrow relative">Get in touch</p>
        <h2 className="relative mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Let's build something{" "}
          <span className="font-serif font-normal italic">together.</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">
          I'm always open to interesting projects, collaborations, and
          conversations about AI and the web.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn <FiArrowUpRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/about">More about me</Link>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}

function Home() {
  return (
    <>
      <Hero />

      <Section id="work" className="border-t">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects I'm proud of"
          description="A few recent things I've designed, built, and shipped."
          action={{ to: "/project", label: "All projects" }}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, 3).map((project, index) => (
            <Reveal key={project.title} delay={index * 80} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've worked"
          action={{ to: "/experience", label: "Full experience" }}
        />
        <ExperienceTimeline compact />
      </Section>

      <Section className="border-t">
        <SectionHeader
          eyebrow="Skills"
          title="My toolkit"
          description="Technologies I use to design, build, and ship intelligent full stack products."
        />
        <SkillsGrid />
      </Section>

      <Section className="border-t">
        <SectionHeader
          eyebrow="Writing"
          title="Latest articles"
          description="Notes on Generative AI, JavaScript, and how things work under the hood."
          action={{ to: "/blog", label: "All articles" }}
        />
        <div className="grid gap-4">
          {BLOGS.slice(0, 3).map((post, index) => (
            <Reveal key={post.title} delay={index * 80}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactCta />
    </>
  );
}

export default Home;
