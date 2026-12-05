import { SOCIALS } from "@/data/profile";
import { cn } from "@/lib/utils";

function SocialLinks({ className }) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {SOCIALS.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Icon className="h-[17px] w-[17px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
