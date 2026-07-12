interface SectionTitleProps {
  title: string;
  description: string;
}

export default function SectionTitle({
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-4xl font-bold tracking-tight">
        {title}
      </h2>

      <p className="mt-4 text-lg leading-8 text-neutral-400">
        {description}
      </p>
    </div>
  );
}