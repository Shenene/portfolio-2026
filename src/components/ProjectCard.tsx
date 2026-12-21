type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  imageSrc: string;
  imageAlt: string;
};

function ProjectCard({ title, description, technologies, imageSrc, imageAlt }: ProjectCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-divider bg-white p-3 shadow-sm">
      <div className="aspect-10/7 w-full overflow-hidden rounded-2xl bg-ivory">
        <img src={imageSrc} alt={imageAlt} className="block h-full w-full object-contain" loading="lazy" decoding="async" />
      </div>

      <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-navy">{title}</h3>

      <p className="mt-2 text-sm font-semibold leading-5 text-navy">{description}</p>

      <ul aria-label={`${title} technologies`} className="mt-auto flex flex-wrap gap-2 pt-3">
        {technologies.map((technology) => (
          <li key={technology} className="rounded-full bg-chip-bg px-2 py-1 text-xs font-medium text-navy">
            {technology}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default ProjectCard;
