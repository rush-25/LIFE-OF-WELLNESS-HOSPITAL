import { CaretRight } from '@phosphor-icons/react';
import { RoutePath } from '../../types/navigation';

export interface BreadcrumbItem {
  label: string;
  route?: RoutePath;
}

export default function Breadcrumb({
  items,
  onNavigate,
}: {
  items: BreadcrumbItem[];
  onNavigate?: (route: RoutePath) => void;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          {idx > 0 && <CaretRight weight="bold" className="h-3 w-3 text-slate-400" />}
          {item.route && onNavigate ? (
            <button
              type="button"
              onClick={() => onNavigate(item.route!)}
              className="font-medium text-[#1B80F3] hover:underline cursor-pointer"
            >
              {item.label}
            </button>
          ) : (
            <span className="font-medium text-[#17324D]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
