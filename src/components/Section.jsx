import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export function Section({ id, className, children }) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          to={action.to}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {action.label}
          <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </Reveal>
  );
}

// Top-of-page header used by every page except Home.
export function PageHeader({ eyebrow, title, description, children }) {
  return (
    <header className="relative overflow-hidden border-b">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-page relative pb-14 pt-16 sm:pb-16 sm:pt-24">
        <Reveal>
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
