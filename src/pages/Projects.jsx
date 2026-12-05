import { PROJECTS } from "@/data/projects";
import { PageHeader, Section } from "@/components/Section";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";

function Projects() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've built."
        description="From AI-powered platforms to full stack web apps: a collection of products I've designed, built, and shipped."
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 80} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

export default Projects;
