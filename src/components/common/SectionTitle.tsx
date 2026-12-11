export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
          light ? 'text-sky-300' : 'text-[#1B80F3]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-[Plus_Jakarta_Sans] text-2xl font-extrabold leading-tight tracking-tight sm:mt-2.5 sm:text-4xl lg:text-[2.45rem] lg:leading-[1.15] ${
          light ? 'text-white' : 'text-[#17324D]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:mt-3.5 sm:text-base lg:text-lg ${
            light ? 'text-slate-300' : 'text-[#64748B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
