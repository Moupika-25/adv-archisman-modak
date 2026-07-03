interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="text-sm uppercase tracking-[0.25em] text-[#B38B42]">
        {subtitle}
      </p>

      <h2 className="mt-2 text-4xl md:text-5xl text-[#262626]">
        {title}
      </h2>
    </div>
  );
}