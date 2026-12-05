import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { PROFILE } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { PageHeader, Section } from "@/components/Section";
import Reveal from "@/components/Reveal";

function Resume() {
  const { preview, download } = PROFILE.resume;
  const openLink = preview.replace(/\/preview$/, "/view");

  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title="My resume."
        description="A one-page summary of my experience, skills, and projects."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={download} target="_blank" rel="noopener noreferrer">
              <FiDownload /> Download CV
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={openLink} target="_blank" rel="noopener noreferrer">
              Open in new tab <FiArrowUpRight />
            </a>
          </Button>
        </div>
      </PageHeader>

      <Section>
        <Reveal className="overflow-hidden rounded-2xl border bg-card p-2 shadow-sm">
          <iframe
            src={preview}
            title="Aryan Kumar resume"
            allow="autoplay"
            className="aspect-[3/4] w-full rounded-xl bg-white sm:aspect-auto sm:h-[1000px]"
          />
        </Reveal>
      </Section>
    </>
  );
}

export default Resume;
