import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../data/portfolio';
import { getParallaxRange, getProjectColumnParallaxRange } from '../utils/parallax';
import { ProjectMockup } from './ProjectMockups';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  allProjects: ProjectItem[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onSelectProject: (projectId: string) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'mobile', label: 'Mobile App' },
  { id: 'web', label: 'Web Design' },
  { id: 'system', label: 'System UI' },
];

interface ParallaxProjectCardProps {
  project: ProjectItem;
  index: number;
  isDesktopGrid: boolean;
  prefersReduced: boolean;
  smoothProgress: MotionValue<number>;
  onSelectProject: (projectId: string) => void;
}

function ParallaxProjectCard({
  project,
  index,
  isDesktopGrid,
  prefersReduced,
  smoothProgress,
  onSelectProject,
}: ParallaxProjectCardProps) {
  const cardY = useTransform(
    smoothProgress,
    [0, 1],
    getProjectColumnParallaxRange(index, isDesktopGrid, prefersReduced)
  );
  const mockupY = useTransform(
    smoothProgress,
    [0, 1],
    getParallaxRange(14, -14, prefersReduced)
  );
  const numeralY = useTransform(
    smoothProgress,
    [0, 1],
    getParallaxRange(-12, 14, prefersReduced)
  );

  return (
    <motion.article
      layout={!prefersReduced}
      style={{ y: cardY }}
      initial={prefersReduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: prefersReduced ? 0 : index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex flex-col"
    >
      <button
        type="button"
        onClick={() => onSelectProject(project.id)}
        aria-label={`Open case study for ${project.title}`}
        className="group text-left flex flex-col w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121212] rounded-xl cursor-pointer"
      >
        {/* Colored Showcase Panel */}
        <div
          className="relative w-full h-[350px] sm:h-[380px] rounded-xl overflow-hidden flex flex-col justify-between p-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 shadow-[0_8px_20px_rgba(18,18,18,0.06)] group-hover:shadow-[0_18px_36px_rgba(18,18,18,0.14)]"
          style={{ backgroundColor: project.accentBg }}
        >
          {/* Interactive Hover Indicator */}
          <div className="flex items-center justify-between text-white/85 z-10">
            <span className="text-[11px] font-semibold tracking-wider uppercase">
              {project.categoryLabel}
            </span>
            <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-white group-hover:text-[#121212] transition-all duration-200">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Mockup Centerpiece (Foreground Internal Parallax Layer) */}
          <motion.div
            style={{ y: mockupY }}
            className="flex-1 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          >
            <ProjectMockup projectId={project.id} compact />
          </motion.div>

          {/* Giant Crisp White Numeral at Bottom (Counter-Depth Internal Parallax Layer) */}
          <motion.div
            style={{ y: numeralY }}
            className="flex justify-end items-end z-10 -mb-2 pr-1"
          >
            <span
              aria-hidden="true"
              className="text-[5.2rem] sm:text-[5.8rem] font-black leading-[0.82] text-white tabular-nums select-none tracking-tighter"
            >
              {project.number}
            </span>
          </motion.div>
        </div>

        {/* Caption Under Card */}
        <div className="pt-3 px-0.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#121212] group-hover:underline">
              {project.title}
            </h3>
            <span className="text-[11px] text-[#7A746D] tabular-nums">{project.year}</span>
          </div>
          <p className="mt-1 text-[12px] leading-snug text-[#4F4B47]">
            {project.subtitle}
          </p>
        </div>
      </button>
    </motion.article>
  );
}

export function ProjectsSection({
  projects,
  allProjects,
  activeCategory,
  onSelectCategory,
  onSelectProject,
}: ProjectsSectionProps) {
  const prefersReduced = !!useReducedMotion();
  const worksRef = useRef<HTMLElement | null>(null);
  const [isDesktopGrid, setIsDesktopGrid] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktopGrid(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.45,
  });

  const contentTitleY = useTransform(
    smoothProgress,
    [0, 1],
    getParallaxRange(24, -24, prefersReduced)
  );
  const markerUpperY = useTransform(
    smoothProgress,
    [0, 1],
    getParallaxRange(-18, 18, prefersReduced)
  );
  const markerLowerY = useTransform(
    smoothProgress,
    [0, 1],
    getParallaxRange(18, -18, prefersReduced)
  );

  const indexPositions = [
    { id: 'travlo', label: '01', posClass: 'left-[10%] top-[28%]', isUpper: false },
    { id: 'sanora', label: '02', posClass: 'left-[31%] bottom-[2%]', isUpper: false },
    { id: 'factory-flow', label: '03', posClass: 'left-[43%] -top-[18%]', isUpper: true },
    { id: 'agoda', label: '04', posClass: 'left-[60%] bottom-[2%]', isUpper: false },
    { id: 'balancify', label: '05', posClass: 'left-[82%] -top-[14%]', isUpper: true },
  ];

  return (
    <section ref={worksRef} id="works" className="py-14 sm:py-20 overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Outlined CONTENT Header with Interactive 01-05 Chapter Markers */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center mb-10 sm:mb-12"
        >
          <div className="relative inline-block select-none my-4">
            <motion.h2
              style={{ y: contentTitleY }}
              className="text-[3.2rem] sm:text-[5.5rem] md:text-[7.2rem] font-black tracking-[0.06em] leading-none content-outline-text uppercase"
              aria-label="Selected Content Works 01 to 05"
            >
              CONTENT
            </motion.h2>

            {indexPositions.map((idxItem) => {
              const targetProject = allProjects.find((p) => p.id === idxItem.id);
              if (!targetProject) return null;
              return (
                <motion.button
                  key={idxItem.id}
                  type="button"
                  style={{ y: idxItem.isUpper ? markerUpperY : markerLowerY }}
                  onClick={() => onSelectProject(idxItem.id)}
                  aria-label={`Jump to project ${idxItem.label}: ${targetProject.title}`}
                  className={`absolute ${idxItem.posClass} text-[1.1rem] sm:text-[1.75rem] md:text-[2.1rem] font-extrabold text-[#C9BFB3] hover:text-[#121212] transition-colors duration-150 tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-[#121212] rounded-sm`}
                >
                  {idxItem.label}
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-4 inline-flex flex-wrap items-center justify-center gap-1 p-1 bg-[#F4F2EE] rounded-lg border border-black/6"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectCategory(option.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] ${
                    isActive
                      ? 'bg-white text-[#121212] shadow-xs'
                      : 'text-[#625D58] hover:text-[#121212]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Signature 5-Column Color-Blocked Showcase Strip */}
        <div
          data-testid="projects-grid"
          className={`grid gap-4 sm:gap-5 ${
            projects.length >= 4
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-[920px] mx-auto'
          }`}
        >
          {projects.map((project, idx) => (
            <ParallaxProjectCard
              key={project.id}
              project={project}
              index={idx}
              isDesktopGrid={isDesktopGrid}
              prefersReduced={prefersReduced}
              smoothProgress={smoothProgress}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
