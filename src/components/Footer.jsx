import { PROFILE } from "@/data/profile";
import SocialLinks from "./SocialLinks";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {year} {PROFILE.name}. Designed and built by me.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}

export default Footer;
