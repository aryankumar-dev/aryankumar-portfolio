import { PageHeader, Section } from "@/components/Section";
import ExperienceTimeline from "@/components/ExperienceTimeline";

function Experience() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Where I've worked."
        description="The companies I've worked with and the impact I've made."
      />
      <Section>
        <ExperienceTimeline />
      </Section>
    </>
  );
}

export default Experience;
