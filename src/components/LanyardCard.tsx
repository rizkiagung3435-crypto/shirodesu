import {
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  buildFlexibleLanyardPaths,
  clampLanyardOffset,
  computePendulumAngle,
} from '../utils/lanyardPhysics';

const CARD_FRONT_PHOTO_SRC = '/assets/aistudio/ame_f23a95b5.png';

const BIODATA_ROWS = [
  { label: 'Nama', value: 'Rizki Agung Pamungkas' },
  { label: 'Peran', value: 'Graphic & UI/UX Designer' },
  { label: 'Divisi', value: 'As Dokumentasi' },
  { label: 'Aktif', value: 'Est. 2014 – Present' },
  { label: 'Prinsip', value: 'Create · Design · Inspire' },
];

export function LanyardCard() {
  const prefersReduced = useReducedMotion();
  const [frontImgError, setFrontImgError] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);
  const isHoveredRef = useRef(false);

  // Primary spring drives clasp join & card position
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 165, damping: 14, mass: 1.02 });
  const springY = useSpring(rawY, { stiffness: 165, damping: 14, mass: 1.02 });

  // Secondary softer spring creates organic cloth inertia & bow ripple when cursor moves
  const clothTargetX = useMotionValue(0);
  const clothTargetY = useMotionValue(0);
  const lagX = useSpring(clothTargetX, { stiffness: 90, damping: 10, mass: 1.25 });
  const lagY = useSpring(clothTargetY, { stiffness: 90, damping: 11, mass: 1.25 });

  // Gentle idle pendulum breath when cursor is away
  const breezeAngle = useMotionValue(0);
  useAnimationFrame((time) => {
    if (prefersReduced || isDragging || isHoveredRef.current) {
      breezeAngle.set(0);
      return;
    }
    const sway = Math.sin(time * 0.0014) * 0.75 + Math.sin(time * 0.00085) * 0.3;
    breezeAngle.set(sway);
  });

  // Live flexible cloth Bezier paths updated from clasp displacement + cloth cursor ripple
  const collarArchPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).collarArch
  );
  const leftFoldOuterPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).leftFoldOuter
  );
  const leftFoldAccentPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).leftFoldAccent
  );
  const rightFoldOuterPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).rightFoldOuter
  );
  const rightFoldAccentPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).rightFoldAccent
  );
  const leftStrapPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).leftStrap
  );
  const leftLowerPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).leftLowerBatik
  );
  const leftTextPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).leftTextPath
  );

  const rightStrapPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).rightStrap
  );
  const rightLowerPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).rightLowerBatik
  );
  const rightTextPath = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number).rightTextPath
  );

  // Live numeric MotionValues for embedded motifs (using style x/y/rotate avoids SVG transform string reset)
  const leftShoulderX = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .leftShoulderPoint.x
  );
  const leftShoulderY = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .leftShoulderPoint.y
  );
  const leftShoulderRot = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .leftSlopeAngle - 90
  );

  const rightShoulderX = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .rightShoulderPoint.x
  );
  const rightShoulderY = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .rightShoulderPoint.y
  );
  const rightShoulderRot = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .rightSlopeAngle - 90
  );

  const lowerNibX = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .rightLowerPoint.x
  );
  const lowerNibY = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .rightLowerPoint.y
  );
  const lowerNibRot = useTransform(
    [springX, springY, lagX, lagY],
    ([cx, cy, lx, ly]) =>
      buildFlexibleLanyardPaths(cx as number, cy as number, lx as number, ly as number)
        .rightLowerAngle - 90
  );

  // Pendulum swing angle of the hanging buckle + card holder
  const pendulumRotate = useTransform(
    [springX, breezeAngle],
    ([latestX, latestBreeze]) =>
      computePendulumAngle(
        latestX as number,
        prefersReduced ? 0 : (latestBreeze as number),
        -1.2
      )
  );

  // 3D pointer tilt
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);

  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 20 });

  // Hover moves the cloth ribbons & sways gently toward cursor without jumping out from under clicks
  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isDragging || !stageRef.current) return;
    isHoveredRef.current = true;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    rawX.set(Math.max(-12, Math.min(12, nx * 11)));
    rawY.set(Math.max(-6, Math.min(8, ny * 6)));
    clothTargetX.set(Math.max(-34, Math.min(34, nx * 32)));
    clothTargetY.set(Math.max(-16, Math.min(20, ny * 16)));
  };

  const handleStageMouseLeave = () => {
    isHoveredRef.current = false;
    if (!isDragging) {
      rawX.set(0);
      rawY.set(0);
      clothTargetX.set(0);
      clothTargetY.set(0);
    }
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const handleCardMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawTiltX.set((0.5 - py) * 16);
    rawTiltY.set((px - 0.5) * 18);
  };

  const handleCardMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || event.button !== 0) return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    didDragRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || prefersReduced) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;

    if (!didDragRef.current && Math.hypot(dx, dy) > 6) {
      didDragRef.current = true;
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer already released
      }
    }

    if (didDragRef.current) {
      const clamped = clampLanyardOffset(dx, dy);
      rawX.set(clamped.x);
      rawY.set(clamped.y);
      clothTargetX.set(clamped.x * 1.15);
      clothTargetY.set(clamped.y * 1.1);
    }
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = null;
    if (isDragging) {
      setIsDragging(false);
      isHoveredRef.current = false;
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore if pointer capture is already released
      }
      rawX.set(0);
      rawY.set(0);
      clothTargetX.set(0);
      clothTargetY.set(0);
    }
    setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  const handleCardClick = () => {
    if (didDragRef.current) return;
    setIsFlipped((prev) => !prev);
  };

  return (
    <div className="relative flex flex-col items-center pt-1 pb-4 select-none">
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ perspective: '1200px' }}
        className={`relative w-[280px] flex flex-col items-center touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Flexible Graphic Designer Purple-Tech Cloth Lanyard (1 SVG unit = 1 CSS pixel at 280px width) */}
        <svg
          viewBox="0 0 280 206"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[280px] h-[206px] relative z-10 pointer-events-none overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Deep Obsidian Charcoal-Violet Woven Strap Gradient */}
            <linearGradient id="purpleTechBase" x1="140" y1="18" x2="140" y2="196" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#141322" />
              <stop offset="55%" stopColor="#100F1C" />
              <stop offset="100%" stopColor="#0C0B16" />
            </linearGradient>

            {/* Inner Neck Arch Deep Royal Indigo Gradient */}
            <linearGradient id="collarIndigoArch" x1="140" y1="6" x2="140" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#462DA8" />
              <stop offset="100%" stopColor="#342084" />
            </linearGradient>

            {/* Vibrant Lavender-Purple Tech Accent Gradient */}
            <linearGradient id="lavenderStreak" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C4B5FD" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#5B21B6" />
            </linearGradient>

            {/* Diagonal Purple & Silver Tech Slash Pattern Along Lower Crossing */}
            <pattern id="purpleTechLower" width="24" height="24" patternUnits="userSpaceOnUse">
              <rect width="24" height="24" fill="#121120" />
              <polygon points="0,18 18,0 24,0 24,6 6,24 0,24" fill="#7C3AED" opacity="0.88" />
              <polygon points="0,22 22,0 24,0 24,2 2,24 0,24" fill="#DDD6FE" opacity="0.92" />
              <line x1="2" y1="6" x2="10" y2="14" stroke="#A78BFA" strokeWidth="0.9" opacity="0.6" />
            </pattern>

            {/* Live Dynamic Centered Sub-Paths Along Flexible Cloth Ribbons */}
            <motion.path id="flexLeftTextPath" d={leftTextPath} />
            <motion.path id="flexRightTextPath" d={rightTextPath} />
          </defs>

          {/* Back Royal-Indigo Neck Collar Arch (Flexible 3D Loop Top) */}
          <motion.path
            d={collarArchPath}
            fill="url(#collarIndigoArch)"
            stroke="#090912"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* LEFT FLEXIBLE CLOTH STRAP (Back Layer at Crossing: Checkerboard + Cursor + "GRAPHIC DESIGNER") */}
          <motion.path
            d={leftStrapPath}
            stroke="#07070E"
            strokeWidth="21.5"
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
          <motion.path
            d={leftStrapPath}
            stroke="url(#purpleTechBase)"
            strokeWidth="19"
            strokeLinecap="butt"
          />
          <motion.path
            d={leftLowerPath}
            stroke="url(#purpleTechLower)"
            strokeWidth="19"
            strokeLinecap="butt"
            opacity="0.72"
          />
          {/* Upper-Left Checkerboard + Vector Cursor Arrow */}
          <motion.g
            style={{
              x: leftShoulderX,
              y: leftShoulderY,
              rotate: leftShoulderRot,
              transformOrigin: '0px 0px',
            }}
          >
            {/* Staggered White/Silver Checkerboard Squares */}
            <rect x="-8.5" y="-12" width="4.5" height="4.5" fill="#F8FAFC" />
            <rect x="0.5" y="-12" width="4.5" height="4.5" fill="#CBD5E1" />
            <rect x="-4" y="-7.5" width="4.5" height="4.5" fill="#FFFFFF" />
            <rect x="5" y="-7.5" width="4.5" height="4.5" fill="#E2E8F0" />
            <rect x="-8.5" y="-3" width="4.5" height="4.5" fill="#E2E8F0" />
            <rect x="0.5" y="-3" width="4.5" height="4.5" fill="#FFFFFF" />
            {/* Outlined Cursor Pointer Arrow */}
            <path
              d="M-1.5 3.5 L6.5 8.8 L2 9.8 L0.5 14 Z"
              fill="#121120"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Diagonal electric-purple stripe below cursor */}
            <polygon points="-9.5,16.5 9.5,22.5 9.5,25.5 -9.5,19.5" fill="url(#lavenderStreak)" />
          </motion.g>
          {/* Curved Left Strap Typography: GRAPHIC DESIGNER */}
          <text
            fill="#FFFFFF"
            fontSize="5.8"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="0.7"
            dominantBaseline="central"
          >
            <textPath href="#flexLeftTextPath" startOffset="50%" textAnchor="middle">
              GRAPHIC DESIGNER
            </textPath>
          </text>

          {/* RIGHT FLEXIBLE CLOTH STRAP (Front Overlapping Layer at Crossing: Pen Nib + "Create · Design · Inspire" + Crossing Fountain Pen) */}
          <motion.path
            d={rightStrapPath}
            stroke="#07070E"
            strokeWidth="21.5"
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
          <motion.path
            d={rightStrapPath}
            stroke="url(#purpleTechBase)"
            strokeWidth="19"
            strokeLinecap="butt"
          />
          <motion.path
            d={rightLowerPath}
            stroke="url(#purpleTechLower)"
            strokeWidth="19"
            strokeLinecap="butt"
            opacity="0.78"
          />
          {/* Upper-Right Pen Tool Nib + Anchor Handle Motif */}
          <motion.g
            style={{
              x: rightShoulderX,
              y: rightShoulderY,
              rotate: rightShoulderRot,
              transformOrigin: '0px 0px',
            }}
          >
            {/* Diagonal purple/silver accent bar above pen nib */}
            <polygon points="-9.5,-15 9.5,-9 9.5,-6 -9.5,-12" fill="url(#lavenderStreak)" opacity="0.92" />
            {/* Curved Bezier handle line + endpoint squares */}
            <path d="M-6.5 -1 Q0 -6.5 6.5 -1" stroke="#C4B5FD" strokeWidth="1" fill="none" />
            <rect x="-7.6" y="-2.2" width="2.2" height="2.2" fill="#FFFFFF" />
            <rect x="5.4" y="-2.2" width="2.2" height="2.2" fill="#FFFFFF" />
            {/* Pen Tool Nib */}
            <path
              d="M0 -5.5 L4.6 3.5 L2.6 8.5 H-2.6 L-4.6 3.5 Z"
              fill="#FFFFFF"
              stroke="#121120"
              strokeWidth="0.6"
            />
            <circle cx="0" cy="1.2" r="1.2" fill="#121120" />
            <line x1="0" y1="-5.5" x2="0" y2="0" stroke="#121120" strokeWidth="0.9" />
            <rect x="-3" y="8.8" width="6" height="1.9" rx="0.4" fill="#E2E8F0" />
            {/* Subtle diagonal tech outline slashes below nib */}
            <line x1="-7" y1="14" x2="7" y2="19" stroke="#C4B5FD" strokeWidth="0.9" opacity="0.7" />
          </motion.g>
          {/* Curved Right Strap Typography: Create · Design · Inspire */}
          <text
            fill="#F8FAFC"
            fillOpacity="0.96"
            fontSize="5.8"
            fontWeight="600"
            letterSpacing="0.45"
            dominantBaseline="central"
          >
            <textPath href="#flexRightTextPath" startOffset="50%" textAnchor="middle">
              Create · Design · Inspire
            </textPath>
          </text>
          {/* Lower Crossing Fountain Pen Nib + Swirling Violet Orbit Arc (Front Strap Above Buckle) */}
          <motion.g
            style={{
              x: lowerNibX,
              y: lowerNibY,
              rotate: lowerNibRot,
              transformOrigin: '0px 0px',
            }}
          >
            <ellipse
              cx="0"
              cy="2.5"
              rx="10"
              ry="3.6"
              transform="rotate(-22)"
              fill="none"
              stroke="#DDD6FE"
              strokeWidth="1.05"
              opacity="0.92"
            />
            <path
              d="M0 -8 L4.6 1.6 L2.4 7 H-2.4 L-4.6 1.6 Z"
              fill="#FFFFFF"
              stroke="#121120"
              strokeWidth="0.6"
            />
            <circle cx="0" cy="-0.6" r="1.25" fill="#121120" />
            <line x1="0" y1="-8" x2="0" y2="-1.8" stroke="#121120" strokeWidth="0.9" />
          </motion.g>

          {/* Flexible 3D Curved Collar Shoulder Folds With Lavender-Violet Highlights */}
          <motion.path
            d={leftFoldOuterPath}
            fill="#141322"
            stroke="#090912"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <motion.path
            d={leftFoldAccentPath}
            fill="url(#lavenderStreak)"
            opacity="0.88"
          />

          <motion.path
            d={rightFoldOuterPath}
            fill="#141322"
            stroke="#090912"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <motion.path
            d={rightFoldAccentPath}
            fill="url(#lavenderStreak)"
            opacity="0.88"
          />
        </svg>

        {/* Connected Hardware: Quick-Release Side-Squeeze Buckle + Striped Stub + Silver Swivel Clasp + Card Holder */}
        {/* Pivot point (50%, 6px) aligns at y = 206 - 16 + 6 = 196px, matching exact strap join! */}
        <motion.div
          style={{
            x: prefersReduced ? 0 : springX,
            y: prefersReduced ? 0 : springY,
            rotate: prefersReduced ? -1.2 : pendulumRotate,
            transformOrigin: '50% 6px',
            transformStyle: 'preserve-3d',
          }}
          whileHover={
            prefersReduced
              ? undefined
              : {
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 280, damping: 20 },
                }
          }
          className="relative z-20 -mt-[16px] w-[212px] sm:w-[222px] flex flex-col items-center"
        >
          {/* Matte Black Quick-Release Plastic Buckle + Purple-Tech Lower Stub + Silver Swivel Lobster Clasp */}
          <div className="relative z-30 flex justify-center -mb-[10px] pointer-events-none">
            <svg
              viewBox="0 0 60 88"
              className="w-[50px] h-[74px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="buckleBody" x1="12" y1="2" x2="48" y2="38" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#32333C" />
                  <stop offset="45%" stopColor="#1C1D24" />
                  <stop offset="100%" stopColor="#101116" />
                </linearGradient>
                <linearGradient id="stubPurple" x1="18" y1="36" x2="42" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#151424" />
                  <stop offset="100%" stopColor="#0E0D18" />
                </linearGradient>
                <linearGradient id="silverMetal" x1="15" y1="50" x2="45" y2="86" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#CBD2DC" />
                  <stop offset="70%" stopColor="#8E96A4" />
                  <stop offset="100%" stopColor="#5C6370" />
                </linearGradient>
              </defs>

              {/* Top Strap Entry Bar of Quick-Release Buckle (Encloses Straps Cleanly) */}
              <rect x="8" y="1" width="44" height="8" rx="2.5" fill="url(#buckleBody)" stroke="#090A0D" strokeWidth="1" />

              {/* Quick-Release Side-Squeeze Buckle Main Body */}
              <path
                d="M11 8 H49 V16 C46 17 45 24 49 26 V36 H11 V26 C15 24 14 17 11 16 Z"
                fill="url(#buckleBody)"
                stroke="#090A0D"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              {/* Side Release Tab Grooves */}
              <rect x="13" y="15" width="4" height="12" rx="1.5" fill="#101116" stroke="#3F424D" strokeWidth="0.6" />
              <rect x="43" y="15" width="4" height="12" rx="1.5" fill="#101116" stroke="#3F424D" strokeWidth="0.6" />
              {/* Center Buckle Snap Window */}
              <rect x="20" y="12" width="20" height="18" rx="3" fill="#16171E" stroke="#383B47" strokeWidth="0.8" />
              <line x1="20" y1="21" x2="40" y2="21" stroke="#090A0D" strokeWidth="1.5" />

              {/* Short Purple-Tech Ribbon Stub Exiting Bottom of Buckle */}
              <rect x="18" y="36" width="24" height="16" fill="url(#stubPurple)" stroke="#090A0D" strokeWidth="1" />
              <polygon points="18,48 34,36 40,36 22,52 18,52" fill="#7C3AED" opacity="0.9" />
              <polygon points="24,52 42,37 42,41 29,52" fill="#C4B5FD" opacity="0.85" />

              {/* Silver Metal D-Ring Loop */}
              <rect
                x="19"
                y="49"
                width="22"
                height="9"
                rx="4.5"
                fill="none"
                stroke="url(#silverMetal)"
                strokeWidth="3"
              />

              {/* Swivel Neck Collar */}
              <rect x="26" y="57" width="8" height="6" rx="2" fill="url(#silverMetal)" stroke="#525866" strokeWidth="0.9" />

              {/* Swivel Lobster Clasp Hooking Directly Into Holder Slot */}
              <path
                d="M30 63C23 63 20 68.5 21.5 75C22.8 81 27 84 30 84C34.5 84 38.5 80 38.5 74.5C38.5 71.5 37 69 35 68L35 71.5C35.5 73 35.5 76 34 78C32.5 80 28 80 26.2 77C24.5 74 25 68.5 30 67C33 66.1 35.5 67 37 68.5L38 65C36 63.3 33.2 63 30 63Z"
                fill="url(#silverMetal)"
                stroke="#4B515E"
                strokeWidth="1"
              />
              <path
                d="M37.5 67.5L42 66L41 69L37.5 69.5Z"
                fill="#D1D5DB"
                stroke="#4B515E"
                strokeWidth="0.8"
              />
            </svg>
          </div>

          {/* Interactive 3D Flippable Clear ID Card Holder ("Tempat ID Card") */}
          <button
            ref={cardRef}
            type="button"
            onClick={handleCardClick}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? 'Flip ID card to view front photo'
                : 'Flip ID card to view biodata'
            }
            className="relative block w-full text-left cursor-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] rounded-[16px]"
          >
            <motion.div
              style={{
                rotateX: prefersReduced ? 0 : tiltX,
                rotateY: prefersReduced ? (isFlipped ? 180 : 0) : tiltY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full"
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 240, damping: 24 }
                }
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full"
              >
                {/* FRONT FACE: Frosted Polycarbonate Holder + Rizki's 4:5 ID Card */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="relative rounded-[16px] p-[6px] pt-[16px] bg-gradient-to-b from-white via-[#F6F6F8] to-[#EFEFF4] border border-[#CBD5E1] shadow-[0_6px_16px_rgba(18,18,18,0.08)]"
                >
                  {/* Top Reinforced Clasp Slot Punch */}
                  <div className="absolute top-[5px] left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
                    <div className="w-9 h-[6px] rounded-full bg-white border border-[#94A3B8]/60 shadow-[inset_0_1px_2px_rgba(18,18,18,0.12)]" />
                  </div>

                  {/* Inner 4:5 Front Photo Card */}
                  <div className="relative rounded-[11px] overflow-hidden aspect-[4/5] bg-white border border-black/10">
                    {frontImgError ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-white text-[#121212]">
                        <p className="text-xs font-extrabold tracking-wider uppercase">
                          Rizki Agung Pamungkas
                        </p>
                        <p className="mt-1 text-[11px] text-[#524E4A]">As Dokumentasi</p>
                      </div>
                    ) : (
                      <img
                        src={CARD_FRONT_PHOTO_SRC}
                        alt="ID Card Rizki Agung Pamungkas - As Dokumentasi"
                        referrerPolicy="no-referrer"
                        draggable={false}
                        onError={() => setFrontImgError(true)}
                        className="w-full h-full object-cover object-center pointer-events-none"
                      />
                    )}
                  </div>
                </div>

                {/* BACK FACE: Matching Front Monochrome Editorial Design with Biodata */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-[16px] p-[6px] pt-[16px] bg-gradient-to-b from-white via-[#F6F6F8] to-[#EFEFF4] border border-[#CBD5E1] shadow-[0_6px_16px_rgba(18,18,18,0.08)]"
                >
                  {/* Top Reinforced Clasp Slot Punch */}
                  <div className="absolute top-[5px] left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none z-10">
                    <div className="w-9 h-[6px] rounded-full bg-white border border-[#94A3B8]/60 shadow-[inset_0_1px_2px_rgba(18,18,18,0.12)]" />
                  </div>

                  {/* White Editorial Back Card Mirroring Front Typography & Contrast */}
                  <div className="relative rounded-[11px] w-full h-full overflow-hidden bg-white border border-black/10 flex flex-col justify-between p-2.5 text-[#111111]">
                    {/* Top Bar & Monochrome Strip Matching Front Card */}
                    <div>
                      <div className="flex items-center justify-between text-[6.5px] font-bold tracking-[0.06em] uppercase text-[#111111]">
                        <span>Rizki Agung Pamungkas</span>
                        <span>As Dokumentasi</span>
                      </div>
                      <div className="mt-1 h-[6px] w-full bg-gradient-to-r from-[#232224] via-[#4E4C4F] to-[#1A1A1C] rounded-[1px]" />

                      {/* Bold Condensed BIODATA Headline */}
                      <div className="mt-2 flex items-baseline justify-between border-b border-black/10 pb-1">
                        <span className="text-[20px] font-black tracking-[-0.04em] leading-none uppercase text-[#111111]">
                          Biodata
                        </span>
                        <span className="text-[8px] font-extrabold tracking-[0.14em] uppercase text-[#111111] tabular-nums">
                          Est · 2014
                        </span>
                      </div>
                    </div>

                    {/* Clean Structured Biodata Fields */}
                    <dl className="my-auto py-1 space-y-1.5">
                      {BIODATA_ROWS.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-baseline justify-between gap-2 border-b border-black/6 pb-1 last:border-b-0 last:pb-0"
                        >
                          <dt className="text-[7.5px] font-bold uppercase tracking-[0.08em] text-[#6B6661] shrink-0">
                            {row.label}
                          </dt>
                          <dd className="text-[9px] font-extrabold text-right text-[#111111] leading-tight truncate">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Slanted High-Contrast Black Block Matching Front "RIZKI" Footer */}
                    <div
                      className="relative -mx-1 -mb-1 pt-2 pb-1.5 px-3 bg-[#0B0B0C] text-white flex items-center justify-between"
                      style={{ clipPath: 'polygon(4% 0, 96% 0, 100% 100%, 0% 100%)' }}
                    >
                      <span className="text-[15px] font-black italic tracking-[-0.02em] leading-none uppercase">
                        RIZKI
                      </span>
                      <span className="text-[7px] font-bold tracking-[0.18em] uppercase text-white/75 tabular-nums">
                        Portfolio ’25
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
