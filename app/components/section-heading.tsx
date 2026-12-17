type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="mb-10 sm:mb-12">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft/80 sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-6 tracking-normal text-muted sm:text-base sm:leading-7">
          {description}
        </p>
      )}
    </header>
  );
}
