interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export default function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  const isDarkBg = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 sm:h-12 sm:w-12 ${
          isDarkBg ? 'shadow-sm ring-1 ring-white/20' : 'ring-1 ring-slate-200/80 shadow-xs'
        }`}
      >
        <img
          src="/images/logo.webp"
          alt="Life of Wellness Hospital logo"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-[Manrope] text-[13.5px] sm:text-[16px] font-extrabold tracking-[-0.02em] whitespace-nowrap ${
            isDarkBg ? 'text-white' : 'text-[#17324D]'
          }`}
        >
          LIFE OF WELLNESS
        </span>
        <span
          className={`mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] whitespace-nowrap ${
            isDarkBg ? 'text-[#93C5FD]' : 'text-[#1B80F3]'
          }`}
        >
          Hospital · Seeduwa
        </span>
      </div>
    </div>
  );
}
