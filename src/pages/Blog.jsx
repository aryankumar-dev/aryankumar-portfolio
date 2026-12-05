import { BLOGS } from "@/data/blogs";
import { PageHeader, Section } from "@/components/Section";
import Reveal from "@/components/Reveal";
import BlogCard from "@/components/BlogCard";

function Blog() {
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Notes on AI, JavaScript, and the web."
        description="Articles I've written on Generative AI, prompting, agents, and how JavaScript works under the hood."
      />
      <Section>
        <div className="grid gap-4">
          {BLOGS.map((post, index) => (
            <Reveal key={post.title} delay={Math.min(index, 3) * 60}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

export default Blog;
