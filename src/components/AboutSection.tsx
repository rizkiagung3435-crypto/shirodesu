import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  CONTACT_LINKS,
  LEADERSHIP_EXPERIENCE,
  SOFTWARES,
  WORK_EXPERIENCE,
} from '../data/portfolio';
import { getParallaxRange } from '../utils/parallax';
import { LanyardCard } from './LanyardCard';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const aboutRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.45,
  });

  const lanyardParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    getParallaxRange(28, -28, !!prefersReduced)
  );
  const bioParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    getParallaxRange(-14, 14, !!prefersReduced)
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email.label);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onOpenContact();
    }
  };

  return (
    <section ref={aboutRef} id="about" className="py-14 sm:py-20 border-b border-black/6 overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Hanging Lanyard ID Card (Foreground Parallax Plane) */}
          <motion.div
            style={{ y: lanyardParallaxY }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <LanyardCard />
          </motion.div>

          {/* Right Column: Bio, Experience & Contact/Softwares (Counter-Depth Parallax Plane) */}
          <motion.div style={{ y: bioParallaxY }} className="lg:col-span-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-2xl sm:text-4xl tracking-tight text-[#121212] mb-4">
                <span className="font-extrabold">HI, </span>
                <span className="font-serif italic font-semibold">I’m Rizki Agung Pamungkas</span>
              </h2>

              <p className="text-[15px] sm:text-base leading-[1.7] text-[#35322F] max-w-[65ch]">
                I am an UI/UX Designer and I design because I love solving problems, questioning
                ‘why,’ and making things feel right. UI/UX isn’t just about screens, it’s about
                people, habits, and the tiny details that make a product worth using. It’s not just
                about looking good; it’s about feeling effortless. If it makes sense without
                overthinking, I’ve done my job.
              </p>
            </motion.div>

            {/* Hairline Separator */}
            <div className="my-8 border-t border-black/8" />

            {/* 3-Column Resume & Contact Grid */}
            <div
              id="experience"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9"
            >
              {/* Experience Column 1: Design & Internships */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.05 }}
              >
                <h3 className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#121212] mb-4">
                  Experience
                </h3>
                <ul className="space-y-4">
                  {WORK_EXPERIENCE.map((item) => (
                    <li key={item.title} className="group">
                      <p className="text-[13.5px] font-semibold text-[#181716] leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-[#6B6661] mt-0.5 tabular-nums">
                        {item.subtitle}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Experience Column 2: Leadership & Campus */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.12 }}
              >
                <h3 className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#121212] mb-4">
                  Experience
                </h3>
                <ul className="space-y-4">
                  {LEADERSHIP_EXPERIENCE.map((item) => (
                    <li key={item.title}>
                      <p className="text-[13.5px] font-semibold text-[#181716] leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[12px] text-[#6B6661] mt-0.5">{item.subtitle}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Column 3: Contact + Softwares */}
              <motion.div
                id="contact"
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="sm:col-span-2 lg:col-span-1 flex flex-col justify-between gap-7"
              >
                <div>
                  <h3 className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#121212] mb-4">
                    Contact
                  </h3>
                  <ul className="space-y-3">
                    {/* Behance */}
                    <li>
                      <a
                        href={CONTACT_LINKS.behance.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 group text-[12px] text-[#3E3B37] hover:text-[#121212] transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className="w-6 h-6 rounded-[5px] bg-[#191919] text-white font-bold text-[11px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                        >
                          Bē
                        </span>
                        <span className="truncate">{CONTACT_LINKS.behance.label}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-60 shrink-0 transition-opacity" />
                      </a>
                    </li>

                    {/* LinkedIn */}
                    <li>
                      <a
                        href={CONTACT_LINKS.linkedin.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 group text-[12px] text-[#3E3B37] hover:text-[#121212] transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className="w-6 h-6 rounded-[5px] bg-[#0A66C2] text-white font-extrabold text-[11px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                        >
                          in
                        </span>
                        <span className="truncate">{CONTACT_LINKS.linkedin.label}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-60 shrink-0 transition-opacity" />
                      </a>
                    </li>

                    {/* Email + Copy */}
                    <li className="flex items-center gap-2">
                      <a
                        href={CONTACT_LINKS.email.href}
                        className="flex items-center gap-2.5 group text-[12px] text-[#3E3B37] hover:text-[#121212] transition-colors min-w-0"
                      >
                        <span
                          aria-hidden="true"
                          className="w-6 h-6 rounded-[5px] bg-white border border-black/15 text-[#EA4335] font-extrabold text-[11px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                        >
                          M
                        </span>
                        <span className="truncate">{CONTACT_LINKS.email.label}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#6B6661] hover:text-[#121212] hover:bg-black/5 transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedEmail ? (
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </li>
                  </ul>

                  {copiedEmail && (
                    <p className="mt-2 text-xs font-medium text-emerald-700" role="status">
                      Email copied to clipboard.
                    </p>
                  )}
                </div>

                {/* Softwares Row */}
                <div>
                  <h3 className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#121212] mb-3">
                    Softwares
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {SOFTWARES.map((tool) => (
                      <div
                        key={tool.id}
                        title={tool.name}
                        aria-label={tool.name}
                        className="w-7 h-7 rounded-[6px] flex items-center justify-center text-[11px] font-bold border border-black/10 shadow-xs hover:-translate-y-0.5 transition-transform"
                        style={{
                          backgroundColor: tool.bgColor,
                          color: tool.textColor,
                        }}
                      >
                        {tool.id === 'figma' ? (
                          <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
                            <path d="M9 2a3 3 0 0 0 0 6h3V2H9Z" fill="#F24E1E" />
                            <path d="M12 2h3a3 3 0 0 1 0 6h-3V2Z" fill="#FF7262" />
                            <path d="M12 8h3a3 3 0 0 1 0 6h-3V8Z" fill="#1ABCFE" />
                            <path d="M9 8a3 3 0 0 0 0 6h3V8H9Z" fill="#A259FF" />
                            <path d="M9 14a3 3 0 1 0 3 3v-3H9Z" fill="#0ACF83" />
                          </svg>
                        ) : tool.id === 'sketch' ? (
                          <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
                            <path d="M12 21L3 10.5L6.5 4.5H17.5L21 10.5L12 21Z" fill="#FDB300" />
                            <path d="M12 21L7.5 10.5H16.5L12 21Z" fill="#EA6C00" />
                            <path d="M7.5 10.5L12 4.5L16.5 10.5H7.5Z" fill="#FDD231" />
                          </svg>
                        ) : (
                          <span>{tool.shortLabel}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
