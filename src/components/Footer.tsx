import { ArrowUp } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-black/8 py-8 mt-6">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6661]">
        <p>© 2025 Rizki Agung Pamungkas. All rights reserved.</p>

        <div className="flex items-center gap-6">
          <a
            href={CONTACT_LINKS.behance.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#121212] transition-colors"
          >
            Behance
          </a>
          <a
            href={CONTACT_LINKS.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#121212] transition-colors"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 font-semibold text-[#121212] hover:opacity-70 transition-opacity cursor-pointer"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
