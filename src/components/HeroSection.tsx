import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { getParallaxRange } from '../utils/parallax';

const HERO_CHARACTER_SRC = '/assets/aistudio/Gemini_Generated_Image_kpeckpeckpeckpec2_0cb9f4f8.jpg';

const LETTERS = [
  { char: 'P', className: 'translate-y-4 -rotate-6 text-[3.1rem] sm:text-[5.2rem] md:text-[6.8rem]' },
  { char: 'O', className: 'translate-y-10 rotate-6 text-[2.7rem] sm:text-[4.4rem] md:text-[5.6rem]' },
  { char: 'R', className: '-translate-y-1 -rotate-12 text-[2.9rem] sm:text-[4.9rem] md:text-[6.3rem]' },
  { char: 'T', className: '-translate-y-4 rotate-1 text-[3.8rem] sm:text-[6.2rem] md:text-[8.1rem] z-10' },
  { char: 'F', className: 'translate-y-1 rotate-[18deg] text-[2.8rem] sm:text-[4.6rem] md:text-[5.9rem]' },
  { char: 'O', className: 'translate-y-12 -rotate-3 text-[2.7rem] sm:text-[4.5rem] md:text-[5.7rem]' },
  { char: 'L', className: 'translate-y-10 -rotate-6 text-[2.5rem] sm:text-[4.1rem] md:text-[5.2rem]' },
  { char: 'I', className: 'translate-y-6 rotate-6 text-[2.6rem] sm:text-[4.3rem] md:text-[5.4rem]' },
  { char: 'O', className: 'translate-y-12 -rotate-2 text-[2.3rem] sm:text-[3.8rem] md:text-[4.9rem]' },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  const titleY = useTransform(smoothProgress, [0, 1], getParallaxRange(0, -56, !!prefersReduced));
  const yearY = useTransform(smoothProgress, [0, 1], getParallaxRange(0, -86, !!prefersReduced));
  const labelY = useTransform(smoothProgress, [0, 1], getParallaxRange(0, -28, !!prefersReduced));
  const characterY = useTransform(smoothProgress, [0, 1], getParallaxRange(0, 44, !!prefersReduced));
  const characterScale = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1, 1.035]
  );

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative pt-10 sm:pt-14 pb-0 overflow-hidden border-b border-black/5"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8 flex flex-col items-center">
        {/* Staggered PORTFOLIO '25 Display Lockup */}
        <div className="relative z-20 w-full max-w-[780px] flex flex-col items-center">
          <motion.div
            style={{ y: titleY }}
            className="relative flex items-center justify-center select-none"
            aria-label="Portfolio '25"
          >
            <h1 className="flex items-baseline justify-center font-black text-[#121212] tracking-tight leading-none">
              {LETTERS.map((item, idx) => (
                <motion.span
                  key={`${item.char}-${idx}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReduced ? undefined : { y: -6, transition: { duration: 0.18 } }}
                  className={`inline-block mx-[1px] sm:mx-1 cursor-default ${item.className}`}
                >
                  {item.char}
                </motion.span>
              ))}
            </h1>

            {/* '25 Year Stamp (faster parallax layer) */}
            <motion.span
              style={{ y: yearY }}
              initial={prefersReduced ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.35 }}
              className="absolute -top-3 sm:-top-4 right-2 sm:right-12 font-extrabold text-[1.6rem] sm:text-[2.4rem] md:text-[2.9rem] text-[#C2AA8A] tracking-tight tabular-nums select-none"
            >
              ’25
            </motion.span>
          </motion.div>

          {/* RIZKI AGUNG PAMUNGKAS Signature Label */}
          <motion.div
            style={{ y: labelY }}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: prefersReduced ? 0 : 0.3 }}
            className="w-full max-w-[740px] flex justify-start pl-2 sm:pl-6 mt-11 sm:mt-12 mb-3 sm:mb-0 relative z-20"
          >
            <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.1em] sm:tracking-[0.12em] text-[#C2AA8A] uppercase">
              Rizki Agung Pamungkas
            </p>
          </motion.div>
        </div>

        {/* Centered Character Illustration (slower foreground-depth parallax layer) */}
        <motion.div
          style={{ y: characterY, scale: characterScale }}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: prefersReduced ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="-mt-2 sm:-mt-14 md:-mt-16 relative z-10 w-full flex justify-center mix-blend-multiply"
        >
          <img
            src={HERO_CHARACTER_SRC}
            alt="Ilustrasi karakter 2D Rizki Agung Pamungkas"
            draggable={false}
            className="w-full max-w-[330px] sm:max-w-[380px] md:max-w-[410px] h-auto object-contain select-none pointer-events-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
