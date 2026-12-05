import { FiArrowUpRight } from "react-icons/fi";

function BlogCard({ post }) {
  const { imgPath, title, description, platform, link } = post;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-5 rounded-2xl border bg-card p-4 transition-all duration-300 hover:border-foreground/15 hover:bg-accent/60 sm:flex-row sm:items-center sm:p-5"
    >
      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border bg-muted sm:w-52">
        <img
          src={imgPath}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="eyebrow mb-2">{platform}</p>
        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      <FiArrowUpRight
        className="hidden shrink-0 self-start text-lg text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground sm:block"
        aria-hidden="true"
      />
    </a>
  );
}

export default BlogCard;
