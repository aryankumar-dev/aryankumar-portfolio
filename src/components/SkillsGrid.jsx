import { SKILL_GROUPS } from "@/data/skills";
import Reveal from "./Reveal";

function SkillsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {SKILL_GROUPS.map((group, index) => (
        <Reveal
          key={group.title}
          delay={index * 80}
          className="rounded-2xl border bg-card p-6"
        >
          <h3 className="text-base font-semibold tracking-tight">{group.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{group.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {group.skills.map(({ icon: Icon, label }) => (
              <li key={label} className="chip">
                <Icon className="text-muted-foreground" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

export default SkillsGrid;
