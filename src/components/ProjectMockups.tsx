interface ProjectMockupProps {
  projectId: string;
  compact?: boolean;
}

export function ProjectMockup({ projectId, compact = false }: ProjectMockupProps) {
  const scaleClass = compact ? 'scale-100' : 'scale-105 sm:scale-110';

  if (projectId === 'travlo') {
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scaleClass}`}>
        {/* Left iPhone */}
        <div className="w-[96px] sm:w-[104px] h-[196px] sm:h-[210px] rounded-[20px] bg-[#16181D] p-[5px] shadow-[0_18px_32px_rgba(14,22,50,0.32)] -rotate-6 -translate-x-2 translate-y-2 border border-white/15">
          <div className="w-full h-full rounded-[15px] bg-white overflow-hidden flex flex-col">
            <div className="h-3.5 bg-[#F4F6FA] flex items-center justify-center">
              <div className="w-7 h-1 rounded-full bg-[#16181D]/80" />
            </div>
            <div className="px-2 pt-1.5 pb-1">
              <p className="text-[7px] font-bold text-[#1A2B5F] tracking-tight">TRAVLO MAP</p>
              <div className="mt-1 h-16 rounded-lg bg-[#E8EEFA] relative overflow-hidden p-1.5">
                <svg viewBox="0 0 80 50" className="w-full h-full" aria-hidden="true">
                  <path d="M4 38 Q26 14 48 26 T76 10" stroke="#4F6FD8" strokeWidth="2.5" fill="none" strokeDasharray="3 2" />
                  <circle cx="16" cy="28" r="4" fill="#2A4BB8" />
                  <circle cx="62" cy="16" r="4" fill="#10B981" />
                </svg>
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-6 rounded-md bg-[#F2F5FC] px-1.5 flex items-center justify-between gap-1">
                  <span className="text-[5.5px] font-semibold text-[#1E293B] whitespace-nowrap">Step-free Rail</span>
                  <span className="text-[5.5px] font-bold text-[#2A4BB8] whitespace-nowrap">6 min</span>
                </div>
                <div className="h-6 rounded-md bg-[#F2F5FC] px-1.5 flex items-center justify-between gap-1">
                  <span className="text-[5.5px] font-semibold text-[#1E293B] whitespace-nowrap">Lift Access</span>
                  <span className="text-[5.5px] font-bold text-emerald-700 whitespace-nowrap">Open</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right iPhone */}
        <div className="w-[96px] sm:w-[104px] h-[196px] sm:h-[210px] rounded-[20px] bg-[#16181D] p-[5px] shadow-[0_18px_32px_rgba(14,22,50,0.32)] rotate-3 translate-x-2 -translate-y-2 border border-white/15">
          <div className="w-full h-full rounded-[15px] bg-[#F8FAFF] overflow-hidden flex flex-col">
            <div className="h-3.5 bg-white flex items-center justify-center">
              <div className="w-7 h-1 rounded-full bg-[#16181D]/80" />
            </div>
            <div className="p-2 flex-1 flex flex-col justify-between">
              <div>
                <div className="h-14 rounded-lg bg-[#3C58B8] p-2 text-white flex flex-col justify-end">
                  <p className="text-[6.5px] opacity-80">Accessible Guide</p>
                  <p className="text-[8px] font-bold leading-tight">Central Station</p>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-3 w-4/5 rounded bg-[#DCE5F7]" />
                  <div className="h-2.5 w-3/5 rounded bg-[#E7EDF9]" />
                  <div className="h-7 rounded-md bg-white border border-[#DCE5F7] p-1 flex items-center gap-1">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#5A77C8]" />
                    <div className="h-2 w-12 rounded bg-[#CBD6F0]" />
                  </div>
                </div>
              </div>
              <div className="h-5 rounded-md bg-[#2A4BB8] flex items-center justify-center">
                <span className="text-[6px] font-bold text-white tracking-wide">START ROUTE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'sanora') {
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scaleClass}`}>
        <div className="relative w-[190px] sm:w-[205px] h-[220px] flex items-center justify-center">
          {/* Top-left editorial card */}
          <div className="absolute top-1 left-1 w-[124px] rounded-xl bg-[#FAF8F4] p-2.5 shadow-[0_12px_24px_rgba(35,30,24,0.18)] -rotate-12 border border-black/8">
            <p className="text-[6.5px] font-black tracking-wider text-[#26231F] leading-tight">
              OUTSIDE YOUR{' '}
              <br />
              SAFETY WEAR
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              <div className="h-10 rounded bg-[#E3DDD2] flex items-center justify-center text-[6px] font-bold text-[#5A5246]">
                GLOVES
              </div>
              <div className="h-10 rounded bg-[#2B2824] flex items-center justify-center text-[6px] font-bold text-[#EAE4DA]">
                BOOTS
              </div>
            </div>
          </div>

          {/* Center Product Showcase Card */}
          <div className="relative z-10 w-[132px] rounded-xl bg-white p-2.5 shadow-[0_16px_30px_rgba(35,30,24,0.22)] rotate-6 translate-x-3 translate-y-2 border border-black/10">
            <div className="flex items-center justify-between border-b border-black/8 pb-1 mb-1.5">
              <span className="text-[7px] font-extrabold tracking-widest text-[#1F1D1A]">SANORA</span>
              <span className="text-[6px] text-[#787066]">PRO SERIES</span>
            </div>
            <div className="h-14 rounded-lg bg-[#EDE8DF] flex items-center justify-center">
              <svg viewBox="0 0 64 42" className="w-12 h-8" aria-hidden="true">
                <path d="M18 32C18 19 24 10 32 10C40 10 46 19 46 32H18Z" fill="#B89F80" stroke="#26231F" strokeWidth="2" />
                <path d="M13 32H51" stroke="#26231F" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="mt-1.5 text-[7px] font-bold text-[#1F1D1A]">Impact Helmet X1</p>
            <p className="text-[6px] text-[#6B645B]">EN397 Certified Shell</p>
          </div>

          {/* Bottom-left mini card */}
          <div className="absolute bottom-2 left-2 w-[108px] rounded-lg bg-[#23211E] text-white p-2 shadow-lg -rotate-6">
            <p className="text-[6px] font-semibold tracking-wider text-[#D2C7B8]">SPEC SHEET</p>
            <div className="mt-1 h-1.5 w-full rounded bg-white/20" />
            <div className="mt-1 h-1.5 w-2/3 rounded bg-white/20" />
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'factory-flow') {
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scaleClass}`}>
        <div className="relative w-[195px] h-[220px] flex items-center justify-center">
          {/* Upper Dark Screen */}
          <div className="absolute top-3 left-2 w-[134px] h-[94px] rounded-xl bg-[#1C2119] p-2.5 shadow-[0_14px_26px_rgba(25,38,16,0.28)] -rotate-12 border border-white/15">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[6.5px] font-bold text-[#D9ECC0]">LINE 04 · ACTIVE</span>
              <span className="text-[6px] text-[#A8BC8C] tabular-nums">96.4%</span>
            </div>
            <div className="grid grid-cols-3 gap-1 h-10 items-end">
              <div className="bg-[#6B8E4E] h-6 rounded-sm" />
              <div className="bg-[#96BC6C] h-9 rounded-sm" />
              <div className="bg-[#CFE8AD] h-8 rounded-sm" />
            </div>
            <div className="mt-1.5 h-1.5 w-3/4 rounded bg-white/15" />
          </div>

          {/* Lower Tablet Screen */}
          <div className="relative z-10 w-[142px] h-[102px] rounded-xl bg-[#161915] p-2.5 shadow-[0_18px_34px_rgba(20,30,14,0.34)] rotate-12 translate-x-4 translate-y-8 border border-white/15">
            <p className="text-[7px] font-extrabold text-white tracking-wide">FACTORY FLOW</p>
            <p className="text-[6px] text-[#B7CE8F] mt-0.5">Shift Output Overview</p>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between text-[6px] text-white/80">
                <span>Assembly A</span>
                <span className="tabular-nums text-[#CFE8AD]">412 units</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-4/5 bg-[#B7CE8F]" />
              </div>
              <div className="flex items-center justify-between text-[6px] text-white/80">
                <span>Packaging B</span>
                <span className="tabular-nums text-[#CFE8AD]">389 units</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'agoda') {
    return (
      <div className={`relative w-full h-full flex items-center justify-center ${scaleClass}`}>
        {/* Tilted Laptop Mockup */}
        <div className="relative -rotate-6 flex flex-col items-center">
          {/* Screen Lid */}
          <div className="w-[172px] sm:w-[186px] h-[112px] sm:h-[120px] rounded-t-xl bg-[#141416] p-[5px] shadow-[0_14px_28px_rgba(65,15,15,0.3)] border border-white/15">
            <div className="w-full h-full rounded-[6px] bg-white overflow-hidden flex flex-col">
              {/* Mini Web Navbar */}
              <div className="h-4 px-2 border-b border-black/8 flex items-center justify-between">
                <span className="text-[6.5px] font-black text-[#CC5757]">agoda</span>
                <div className="flex gap-1">
                  <div className="w-4 h-1 rounded bg-black/15" />
                  <div className="w-4 h-1 rounded bg-black/15" />
                </div>
              </div>
              {/* Hero Strip */}
              <div className="p-2 flex-1 flex flex-col justify-between bg-[#FFFDFB]">
                <div className="h-10 rounded-md bg-[#F7E5E5] px-2 flex flex-col justify-center">
                  <p className="text-[6.5px] font-bold text-[#7E2424]">Find Calm Stays Worldwide</p>
                  <div className="mt-1 h-2.5 w-full rounded bg-white border border-black/10" />
                </div>
                <div className="grid grid-cols-3 gap-1">
                  <div className="h-8 rounded bg-[#EAEAEA]" />
                  <div className="h-8 rounded bg-[#E0CFCF]" />
                  <div className="h-8 rounded bg-[#D7E2EC]" />
                </div>
              </div>
            </div>
          </div>
          {/* Laptop Base */}
          <div className="w-[198px] sm:w-[214px] h-[10px] rounded-b-lg bg-gradient-to-b from-[#D4D6DA] to-[#9EA2A8] shadow-md flex items-center justify-center">
            <div className="w-8 h-1 rounded-full bg-[#777B82]" />
          </div>
        </div>
      </div>
    );
  }

  // Balancify
  return (
    <div className={`relative w-full h-full flex items-center justify-center ${scaleClass}`}>
      {/* Left Phone */}
      <div className="w-[94px] sm:w-[102px] h-[190px] sm:h-[205px] rounded-[20px] bg-[#16181D] p-[5px] shadow-[0_18px_32px_rgba(24,42,74,0.28)] -rotate-3 -translate-x-2 -translate-y-2 border border-white/20">
        <div className="w-full h-full rounded-[15px] bg-[#F8FBFF] p-2.5 flex flex-col items-center justify-between text-center">
          <div className="w-7 h-1 rounded-full bg-[#16181D]/80" />
          <div>
            <div className="w-8 h-8 rounded-full bg-[#95B3DF]/30 mx-auto mb-2 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-[#4A76B8]" />
            </div>
            <p className="text-[7px] font-extrabold tracking-wider text-[#26426E]">BALANCIFY</p>
            <p className="text-[5.5px] text-[#5B7294] mt-1">Daily rhythm & focus</p>
          </div>
          <div className="w-full h-4 rounded-md bg-[#4A76B8] flex items-center justify-center">
            <span className="text-[5.5px] font-bold text-white">Continue</span>
          </div>
        </div>
      </div>

      {/* Right Phone */}
      <div className="w-[94px] sm:w-[102px] h-[190px] sm:h-[205px] rounded-[20px] bg-[#16181D] p-[5px] shadow-[0_18px_32px_rgba(24,42,74,0.28)] rotate-6 translate-x-2 translate-y-3 border border-white/20">
        <div className="w-full h-full rounded-[15px] bg-white p-2 flex flex-col justify-between">
          <div className="w-7 h-1 rounded-full bg-[#16181D]/80 mx-auto" />
          <div className="space-y-1.5">
            <p className="text-[6.5px] font-bold text-[#1E3356]">Today’s Balance</p>
            <div className="h-14 rounded-lg bg-[#EBF2FC] flex items-center justify-center">
              <div className="w-9 h-9 rounded-full border-4 border-[#4A76B8] border-t-[#C9DCF6] flex items-center justify-center">
                <span className="text-[6px] font-bold text-[#1E3356] tabular-nums">75%</span>
              </div>
            </div>
            <div className="h-5 rounded bg-[#F3F7FD] px-1.5 flex items-center justify-between">
              <span className="text-[5.5px] text-[#354E75]">Deep Focus</span>
              <span className="text-[5.5px] font-bold text-[#4A76B8]">90m</span>
            </div>
            <div className="h-5 rounded bg-[#F3F7FD] px-1.5 flex items-center justify-between">
              <span className="text-[5.5px] text-[#354E75]">Rest Break</span>
              <span className="text-[5.5px] font-bold text-emerald-700">15m</span>
            </div>
          </div>
          <div className="h-3 rounded bg-[#E6EFFB]" />
        </div>
      </div>
    </div>
  );
}
