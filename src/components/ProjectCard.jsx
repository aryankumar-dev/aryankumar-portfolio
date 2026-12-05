import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Button } from "./ui/button";

function ProjectCard({ project }) {
  const { imgPath, title, description, stack, ghLink, demoLink } = project;
  const primaryLink = demoLink || ghLink;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/15 hover:shadow-2xl hover:shadow-black/[0.06] dark:hover:shadow-black/50">
      <a
        href={primaryLink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] overflow-hidden border-b bg-muted"
        aria-label={`Open ${title}`}
        tabIndex={-1}
      >
        <img
          src={imgPath}
          alt={`${title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </a>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          <FiArrowUpRight
            className="mt-1 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        {stack?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {demoLink && (
            <Button asChild size="sm">
              <a href={demoLink} target="_blank" rel="noopener noreferrer">
                Live site <FiArrowUpRight />
              </a>
            </Button>
          )}
          {ghLink && (
            <Button asChild size="sm" variant="outline">
              <a href={ghLink} target="_blank" rel="noopener noreferrer">
                <FiGithub /> Source
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
