import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { EXPERIENCES } from "@/data/experience";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

// `compact` hides the bullet points, for the summary on the home page.
function ExperienceTimeline({ compact = false }) {
  return (
    <ol className="relative">
      {EXPERIENCES.map((exp, index) => {
        const isLast = index === EXPERIENCES.length - 1;
        return (
          <Reveal
            as="li"
            key={`${exp.company}-${exp.title}`}
            delay={index * 80}
            className="relative grid gap-2 pb-10 pl-8 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-12 sm:pl-0"
          >
            {/* Rail and dot */}
            {!isLast && (
              <span
                className="absolute bottom-0 left-[5px] top-3 w-px bg-border sm:left-[calc(12.5rem-0.5px)]"
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                "absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-background ring-1 sm:left-[calc(12.5rem-5.5px)]",
                exp.current ? "bg-brand ring-brand/40" : "bg-muted-foreground/50 ring-border"
              )}
              aria-hidden="true"
            />

            <p className="text-sm tabular-nums text-muted-foreground sm:pt-0.5">
              {exp.duration}
            </p>

            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                  {exp.title}
                </h3>
                {exp.current && (
                  <span className="rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand">
                    Current
                  </span>
                )}
              </div>
              <a
                href={exp.companyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-1 inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {exp.company}
                <FiArrowUpRight className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              {exp.location && (
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <FiMapPin className="shrink-0" /> {exp.location}
                </p>
              )}

              {!compact && exp.responsibilities?.length > 0 && (
                <ul className="mt-4 space-y-2.5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 text-[15px] leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/60"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

export default ExperienceTimeline;
