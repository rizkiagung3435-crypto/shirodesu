import {
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  buildLanyardRibbonPaths,
  clampLanyardOffset,
  computePendulumAngle,
} from '../utils/lanyardPhysics';

export function LanyardCard() {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const cardRef = useRef<HTMLButtonElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);
  const isHoveredRef = useRef(false);

  // Elastic spring translation for physical pull & swing
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 175, damping: 11, mass: 1.08 });
  const springY = useSpring(rawY, { stiffness: 175, damping: 12, mass: 1.08 });

  // Gentle organic ambient sway when idle
  const breezeAngle = useMotionValue(0);
  useAnimationFrame((time) => {
    if (prefersReduced || isDragging || isHoveredRef.current) {
      breezeAngle.set(0);
      return;
    }
    const wave = Math.sin(time * 0.0015) * 1.35 + Math.sin(time * 0.00085) * 0.55;
    breezeAngle.set(wave);
  });

  // Pendulum rotation driven by horizontal displacement + ambient breeze
  const pendulumRotate = useTransform(
    [springX, breezeAngle],
    ([latestX, latestBreeze]) =>
      computePendulumAngle(
        latestX as number,
        prefersReduced ? 0 : (latestBreeze as number),
        -3.5
      )
  );

  // Live continuous closed-loop ribbon curves connecting top mount pin to moving crimp buckle
  const leftStrapPath = useTransform(
    [springX, springY],
    ([lx, ly]) =>
      buildLanyardRibbonPaths(130 + (lx as number) * 0.94, 108 + (ly as number) * 0.94)
        .leftStrap
  );
  const leftStitchPath = useTransform(
    [springX, springY],
    ([lx, ly]) =>
      buildLanyardRibbonPaths(130 + (lx as number) * 0.94, 108 + (ly as number) * 0.94)
        .leftStitch
  );
  const rightStrapPath = useTransform(
    [springX, springY],
    ([lx, ly]) =>
      buildLanyardRibbonPaths(130 + (lx as number) * 0.94, 108 + (ly as number) * 0.94)
        .rightStrap
  );
  const rightStitchPath = useTransform(
    [springX, springY],
    ([lx, ly]) =>
      buildLanyardRibbonPaths(130 + (lx as number) * 0.94, 108 + (ly as number) * 0.94)
        .rightStitch
  );

  // 3D pointer tilt & dynamic glare sweep
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(25);

  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 20 });
  const smoothGlareX = useSpring(glareX, { stiffness: 180, damping: 24 });
  const smoothGlareY = useSpring(glareY, { stiffness: 180, damping: 24 });

  const glareGradient = useMotionTemplate`radial-gradient(circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.16) 38%, rgba(255,255,255,0) 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !cardRef.current) return;
    isHoveredRef.current = true;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawTiltX.set((0.5 - py) * 16);
    rawTiltY.set((px - 0.5) * 18);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    rawTiltX.set(0);
    rawTiltY.set(0);
    glareX.set(50);
    glareY.set(25);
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
      glareX.set(Math.max(10, Math.min(90, 50 + clamped.x * 0.45)));
      glareY.set(Math.max(10, Math.min(90, 25 + clamped.y * 0.5)));
    }
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = null;
    if (isDragging) {
      setIsDragging(false);
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore if pointer capture is already released
      }
    }
    rawX.set(0);
    rawY.set(0);
    setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  const handleCardClick = () => {
    if (didDragRef.current) return;
    setIsFlipped((prev) => !prev);
  };

  return (
    <div className="relative flex flex-col items-center pt-2 pb-4 select-none">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ perspective: '1100px' }}
        className={`relative w-[240px] sm:w-[266px] touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Continuous Unbroken Dual-Tone Woven Lanyard Loop */}
        <svg
          viewBox="0 0 260 132"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto -mb-5 relative z-10 pointer-events-none overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lanyardDark" x1="130" y1="10" x2="130" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2E2C2A" />
              <stop offset="55%" stopColor="#1C1B1A" />
              <stop offset="100%" stopColor="#111110" />
            </linearGradient>
            <linearGradient id="lanyardTan" x1="130" y1="10" x2="130" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D3BF9F" />
              <stop offset="55%" stopColor="#BEA684" />
              <stop offset="100%" stopColor="#A68D6A" />
            </linearGradient>
            <radialGradient id="mountPin" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#F8F8F8" />
              <stop offset="55%" stopColor="#B9BEC6" />
              <stop offset="100%" stopColor="#6D727A" />
            </radialGradient>
          </defs>

          {/* Back Warm-Tan Ribbon Side */}
          <motion.path
            d={rightStrapPath}
            stroke="#8F7859"
            strokeWidth="21"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d={rightStrapPath}
            stroke="url(#lanyardTan)"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d={rightStitchPath}
            stroke="#FFF8EE"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Front Matte Charcoal Ribbon Side */}
          <motion.path
            d={leftStrapPath}
            stroke="#090909"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d={leftStrapPath}
            stroke="url(#lanyardDark)"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d={leftStitchPath}
            stroke="#C8B294"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Top Brushed-Metal Anchor Stud Holding the Loop */}
          <circle cx="130" cy="14" r="8.5" fill="#121212" opacity="0.14" />
          <circle cx="130" cy="13" r="7.5" fill="url(#mountPin)" stroke="#575B62" strokeWidth="1.3" />
          <circle cx="130" cy="13" r="2.5" fill="#464A50" opacity="0.45" />
        </svg>

        {/* Moving Buckle + Swivel Clasp + Swinging ID Card Assembly */}
        <motion.div
          style={{
            x: springX,
            y: springY,
            rotate: pendulumRotate,
            transformOrigin: 'top center',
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
          className="relative z-20"
        >
          {/* Metallic Crimp Collar + Swivel Ring + Alligator Clip */}
          <div className="flex justify-center -mt-4 -mb-2.5 pointer-events-none relative z-30">
            <svg
              viewBox="0 0 48 56"
              className="w-11 h-13 drop-shadow-[0_5px_10px_rgba(18,18,18,0.2)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="buckleGrad" x1="8" y1="2" x2="40" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F5F6F8" />
                  <stop offset="48%" stopColor="#B8BDC4" />
                  <stop offset="100%" stopColor="#6D727B" />
                </linearGradient>
                <linearGradient id="crimpDark" x1="10" y1="2" x2="38" y2="18" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3B3A39" />
                  <stop offset="50%" stopColor="#21201F" />
                  <stop offset="100%" stopColor="#141413" />
                </linearGradient>
              </defs>

              {/* Crimp Collar Gripping Both Strap Ends */}
              <rect x="11" y="2" width="26" height="14" rx="4" fill="url(#crimpDark)" stroke="#111111" strokeWidth="1.2" />
              <line x1="15" y1="6" x2="33" y2="6" stroke="#C2AA8A" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

              {/* Brushed Metal Swivel Loop & D-Ring */}
              <circle cx="24" cy="24" r="7.5" fill="none" stroke="#858A92" strokeWidth="3.5" />
              <circle cx="24" cy="24" r="7.5" fill="none" stroke="#F1F3F5" strokeWidth="1" />

              {/* Alligator Badge Clip */}
              <path
                d="M13 30H35L38 48C38 50 36 52 34 52H14C12 52 10 50 10 48L13 30Z"
                fill="url(#buckleGrad)"
                stroke="#4B4F56"
                strokeWidth="1.4"
              />
              <rect x="18" y="37" width="12" height="5" rx="1.5" fill="#4B4F56" opacity="0.45" />
            </svg>
          </div>

          {/* Interactive 3D Flippable ID Card Holder */}
          <button
            ref={cardRef}
            type="button"
            onClick={handleCardClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? 'Flip ID card to view front photo'
                : 'Flip ID card to view back credentials'
            }
            className="relative block w-full text-left cursor-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121212] rounded-[22px]"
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
                {/* FRONT FACE */}
                <div
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  className="relative rounded-[22px] p-2.5 bg-gradient-to-b from-white/95 to-[#F4F1EC]/95 border border-black/15 shadow-[0_24px_46px_rgba(18,18,18,0.17),inset_0_1px_0_rgba(255,255,255,0.9)]"
                >
                  {/* Top Reinforced Grommet Slot Punch */}
                  <div className="flex items-center justify-center mb-2 pt-0.5">
                    <div className="w-12 h-2.5 rounded-full bg-[#E6E2DC] border border-black/12 shadow-inner" />
                  </div>

                  {/* Inner Printed 4:5 ID Card */}
                  <div className="relative rounded-[14px] overflow-hidden aspect-[4/5] bg-white border border-black/10 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]">
                    {imgError ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#F4F2EE] text-[#121212]">
                        <p className="text-xs font-extrabold tracking-wider uppercase">
                          Rizki Agung Pamungkas
                        </p>
                        <p className="mt-1 text-[11px] text-[#6B6661]">As Dokumentasi</p>
                      </div>
                    ) : (
                      <img
                        src="/assets/aistudio/ame_f23a95b5.png"
                        alt="ID Card Rizki Agung Pamungkas - As Dokumentasi"
                        referrerPolicy="no-referrer"
                        draggable={false}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-center pointer-events-none"
                      />
                    )}

                    {/* Dynamic Pointer-Reactive Plastic Glare */}
                    <motion.div
                      style={{ background: glareGradient }}
                      className="absolute inset-0 pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Subtle Metallic Corner Hologram Mark */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 w-6 h-6 rounded-md bg-gradient-to-br from-[#F4E6CE] via-[#C2AA8A] to-[#8E775A] opacity-85 border border-white/60 shadow-xs flex items-center justify-center"
                    >
                      <span className="text-[7px] font-black tracking-tighter text-[#121212]">
                        ’25
                      </span>
                    </div>
                  </div>

                  {/* Subtle Printed Sleeve Footer */}
                  <div className="mt-2 px-1 flex items-center justify-between text-[9px] font-bold tracking-[0.14em] uppercase text-[#6B6661]">
                    <span>Pass · 01</span>
                    <span>Est. 2014</span>
                  </div>
                </div>

                {/* BACK FACE: Editorial Credential Pass */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-[22px] p-2.5 bg-gradient-to-b from-white/95 to-[#F4F1EC]/95 border border-black/15 shadow-[0_24px_46px_rgba(18,18,18,0.17)]"
                >
                  <div className="flex items-center justify-center mb-2 pt-0.5">
                    <div className="w-12 h-2.5 rounded-full bg-[#E6E2DC] border border-black/12 shadow-inner" />
                  </div>

                  <div className="rounded-[14px] h-[calc(100%-24px)] bg-[#141414] text-white p-4 flex flex-col justify-between border border-black/15 overflow-hidden relative">
                    <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                      <span className="text-[9px] font-bold tracking-[0.16em] uppercase text-[#C2AA8A]">
                        All Access
                      </span>
                      <span className="text-[9px] font-semibold tracking-wider text-white/70 tabular-nums">
                        ID · 2025
                      </span>
                    </div>

                    <div className="my-auto py-3">
                      <p className="text-[10px] tracking-[0.14em] uppercase text-white/60">
                        Holder Name
                      </p>
                      <p className="mt-1 text-base font-extrabold tracking-tight leading-tight text-white">
                        Rizki Agung Pamungkas
                      </p>
                      <p className="mt-1.5 text-xs font-serif italic text-[#D7C1A3]">
                        As Dokumentasi
                      </p>

                      <div className="mt-4 pt-3 border-t border-white/12 grid grid-cols-2 gap-2 text-[10px]">
                        <div>
                          <p className="text-white/50 uppercase tracking-wider text-[8px]">
                            Division
                          </p>
                          <p className="font-semibold text-white mt-0.5">Dokumentasi</p>
                        </div>
                        <div>
                          <p className="text-white/50 uppercase tracking-wider text-[8px]">
                            Since
                          </p>
                          <p className="font-semibold text-white mt-0.5 tabular-nums">2014</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/15">
                      <div className="bg-white rounded-md px-2.5 py-1.5 flex flex-col items-center">
                        <svg viewBox="0 0 160 22" className="w-full h-4" aria-hidden="true">
                          <rect x="2" y="1" width="3" height="20" fill="#121212" />
                          <rect x="8" y="1" width="1.5" height="20" fill="#121212" />
                          <rect x="13" y="1" width="4" height="20" fill="#121212" />
                          <rect x="20" y="1" width="2" height="20" fill="#121212" />
                          <rect x="25" y="1" width="1.5" height="20" fill="#121212" />
                          <rect x="30" y="1" width="5" height="20" fill="#121212" />
                          <rect x="39" y="1" width="2" height="20" fill="#121212" />
                          <rect x="44" y="1" width="3.5" height="20" fill="#121212" />
                          <rect x="51" y="1" width="1.5" height="20" fill="#121212" />
                          <rect x="56" y="1" width="4" height="20" fill="#121212" />
                          <rect x="64" y="1" width="2" height="20" fill="#121212" />
                          <rect x="69" y="1" width="1.5" height="20" fill="#121212" />
                          <rect x="74" y="1" width="4.5" height="20" fill="#121212" />
                          <rect x="82" y="1" width="2" height="20" fill="#121212" />
                          <rect x="87" y="1" width="3" height="20" fill="#121212" />
                          <rect x="93" y="1" width="1.5" height="20" fill="#121212" />
                          <rect x="98" y="1" width="5" height="20" fill="#121212" />
                          <rect x="107" y="1" width="2" height="20" fill="#121212" />
                          <rect x="112" y="1" width="3.5" height="20" fill="#121212" />
                          <rect x="119" y="1" width="2" height="20" fill="#121212" />
                          <rect x="124" y="1" width="1.5" height="20" fill="#121212" />
                          <rect x="129" y="1" width="4" height="20" fill="#121212" />
                          <rect x="137" y="1" width="2" height="20" fill="#121212" />
                          <rect x="142" y="1" width="3" height="20" fill="#121212" />
                          <rect x="148" y="1" width="1.5" height="20" fill="#121212" />
                          <rect x="153" y="1" width="4" height="20" fill="#121212" />
                        </svg>
                        <span className="text-[7px] font-bold tracking-[0.26em] text-[#121212] mt-0.5 tabular-nums">
                          RIZKI-2014-2025
                        </span>
                      </div>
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
