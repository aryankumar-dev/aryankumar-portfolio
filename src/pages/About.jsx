import { FiBookOpen, FiMapPin } from "react-icons/fi";
import avatar from "@/Assets/avatar.jpeg";
import { PROFILE } from "@/data/profile";
import { TOOLS } from "@/data/skills";
import { PageHeader, Section, SectionHeader } from "@/components/Section";
import Reveal from "@/components/Reveal";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsGrid from "@/components/SkillsGrid";
import SocialLinks from "@/components/SocialLinks";

const INTERESTS = [
  "Writing tech blogs on web development, Python, and AI",
  "Experimenting with Generative AI and API integrations",
  "Travelling and exploring new places",
];

function ProfileCard() {
  return (
    <Reveal delay={120} className="rounded-2xl border bg-card p-3 lg:sticky lg:top-24">
      <img
        src={avatar}
        alt="Aryan Kumar"
        className="aspect-square w-full rounded-xl object-cover"
      />
      <div className="px-2 pb-2 pt-4">
        <p className="font-semibold tracking-tight">{PROFILE.name}</p>
        <p className="text-sm text-muted-foreground">
          {PROFILE.role} at{" "}
          <a
            href={PROFILE.currentCompany.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline-offset-4 hover:underline"
          >
            {PROFILE.currentCompany.name}
          </a>
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <FiMapPin className="mt-0.5 shrink-0" /> From {PROFILE.hometown}
          </li>
          <li className="flex items-start gap-2">
            <FiBookOpen className="mt-0.5 shrink-0" /> {PROFILE.education}
          </li>
        </ul>
        <SocialLinks className="-ml-2 mt-4" />
      </div>
    </Reveal>
  );
}

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A developer who loves building useful, intelligent things."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <Reveal className="space-y-6 text-[17px] leading-relaxed text-muted-foreground">
            <p>
              Hey, I'm <span className="font-medium text-foreground">Aryan Kumar</span>{" "}
              from {PROFILE.hometown}. I fell in love with programming and have
              been building things ever since. I graduated from Chandigarh
              University in 2024 with a degree in Computer Science.
            </p>
            <p>
              I have{" "}
              <span className="font-medium text-foreground">
                2+ years of professional experience
              </span>{" "}
              as a full stack developer, and I'm currently a {PROFILE.role} at{" "}
              <span className="font-medium text-foreground">
                {PROFILE.currentCompany.name}
              </span>
              . Before that, I built production MERN and Next.js applications at
              Gravity Engineering Services and Protolabz eServices.
            </p>
            <p>
              My core stack is the{" "}
              <span className="font-medium text-foreground">MERN stack</span>{" "}
              (MongoDB, Express, React, Node.js) and{" "}
              <span className="font-medium text-foreground">Next.js</span>, with
              Python for backend work and automation. I'm fluent in JavaScript,
              Python, and C++.
            </p>
            <p>
              I'm especially passionate about{" "}
              <span className="font-medium text-foreground">Generative AI</span>:
              integrating large language models like OpenAI, Claude, and Gemini
              into products to build intelligent, genuinely useful web
              applications.
            </p>

            <div className="pt-4">
              <h2 className="text-base font-semibold text-foreground">
                Outside of code
              </h2>
              <ul className="mt-3 space-y-2">
                {INTERESTS.map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="border-l-2 border-brand pl-5 pt-2">
              <blockquote className="font-serif text-2xl italic leading-snug text-foreground sm:text-3xl">
                “Build with curiosity, code with purpose. Always explore what's
                next in tech.”
              </blockquote>
            </figure>
          </Reveal>

          <div>
            <ProfileCard />
          </div>
        </div>
      </Section>

      <Section className="border-t">
        <SectionHeader eyebrow="Experience" title="Where I've worked" />
        <ExperienceTimeline />
      </Section>

      <Section className="border-t">
        <SectionHeader eyebrow="Skills" title="My toolkit" />
        <SkillsGrid />
      </Section>

      <Section className="border-t">
        <SectionHeader
          eyebrow="Setup"
          title="Tools I use every day"
        />
        <Reveal as="ul" className="flex flex-wrap gap-2.5">
          {TOOLS.map(({ icon: Icon, label }) => (
            <li key={label} className="chip px-4 py-2 text-sm">
              <Icon className="text-base text-muted-foreground" aria-hidden="true" />
              {label}
            </li>
          ))}
        </Reveal>
      </Section>
    </>
  );
}

export default About;
