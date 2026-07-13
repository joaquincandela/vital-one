export default function HeroBackground() {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1F4D] via-[#0C2E66] to-[#00A8D6]" />

      <div className="absolute left-[-20%] top-0 h-[320px] w-[320px] rounded-full bg-cyan-400/10 blur-[110px] sm:h-[420px] sm:w-[420px] sm:blur-[130px] lg:left-0 lg:h-[500px] lg:w-[500px] lg:blur-[140px]" />

      <div className="absolute bottom-[-90px] right-[-110px] h-[320px] w-[320px] rounded-full bg-cyan-300/20 blur-[120px] sm:h-[420px] sm:w-[420px] sm:blur-[150px] lg:bottom-[-120px] lg:right-[-120px] lg:h-[500px] lg:w-[500px] lg:blur-[180px]" />

      <div className="absolute left-1/2 top-[58%] h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-[110px] sm:top-[55%] sm:h-[460px] sm:w-[460px] sm:blur-[150px] lg:left-auto lg:right-[10%] lg:top-1/2 lg:h-[650px] lg:w-[650px] lg:translate-x-0 lg:blur-[180px]" />

      <div className="absolute left-1/2 top-[22%] hidden h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-cyan-400/10 sm:block lg:left-auto lg:right-[8%] lg:top-[12%] lg:h-[700px] lg:w-[700px] lg:translate-x-0" />
      <div className="absolute left-1/2 top-[28%] hidden h-[300px] w-[300px] -translate-x-1/2 rounded-full border border-cyan-400/10 sm:block lg:left-auto lg:right-[13%] lg:top-[18%] lg:h-[520px] lg:w-[520px] lg:translate-x-0" />
      <div className="absolute left-1/2 top-[34%] hidden h-[210px] w-[210px] -translate-x-1/2 rounded-full border border-cyan-400/10 sm:block lg:left-auto lg:right-[18%] lg:top-[24%] lg:h-[340px] lg:w-[340px] lg:translate-x-0" />

      <div className="absolute left-6 top-28 hidden grid-cols-7 gap-2 opacity-20 sm:grid lg:left-16 lg:top-1/3 lg:gap-3">
        {Array.from({ length: 49 }).map((_, i) => (
          <span
            key={i}
            className="h-1 w-1 rounded-full bg-cyan-300"
          />
        ))}
      </div>

      <div className="absolute bottom-24 right-8 hidden grid-cols-6 gap-2 opacity-20 sm:grid lg:bottom-40 lg:right-24 lg:gap-3">
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className="h-1 w-1 rounded-full bg-cyan-300"
          />
        ))}
      </div>
    </>
  );
}
