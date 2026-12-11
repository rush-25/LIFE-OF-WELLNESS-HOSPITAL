import { useEffect, useRef, useState } from 'react';
import { CaretDown, Check } from '@phosphor-icons/react';

export interface SelectOption {
  value: string;
  label: string;
}

export default function SelectDropdown({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  hasError = false,
  className = '',
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: (string | SelectOption)[];
  placeholder?: string;
  hasError?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const normalized: SelectOption[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );
  const selected = normalized.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={hasError}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-base transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B80F3]/25 cursor-pointer sm:px-4 sm:text-sm ${
          hasError
            ? 'border-[#EC1C25] bg-[#EC1C25]/5 text-[#17324D]'
            : open
            ? 'border-[#1B80F3] bg-white text-[#17324D] ring-2 ring-[#1B80F3]/15'
            : 'border-slate-300 bg-white text-[#17324D] hover:border-[#1B80F3]/60'
        }`}
      >
        <span className={`truncate ${selected ? 'font-medium text-[#17324D]' : 'text-slate-400'}`}>
          {selected ? selected.label : placeholder}
        </span>
        <CaretDown
          weight="bold"
          className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#1B80F3]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="animate-dropdown-in absolute left-0 right-0 top-full z-40 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_20px_45px_-12px_rgba(23,50,77,0.22)]"
        >
          {normalized.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B80F3]/10 font-semibold text-[#1B80F3]'
                      : 'font-medium text-[#17324D] hover:bg-[#F4F7FA] hover:text-[#1B80F3]'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check weight="bold" className="h-4 w-4 shrink-0 text-[#1B80F3]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
