import { ArrowUp } from '@phosphor-icons/react';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export default function BackToTop() {
  const { showBackTop, scrollToTop } = useScrollToTop();

  if (!showBackTop) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-5 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#1B80F3] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1468C9] sm:bottom-6 sm:right-6 cursor-pointer"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
