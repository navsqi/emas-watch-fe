type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-accent/50" />
        <span>{eyebrow}</span>
      </p>
      <h2
        id={id}
        className="mt-3 text-balance text-2xl font-extrabold tracking-tight sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:text-base">
        {description}
      </p>
    </div>
  );
}
