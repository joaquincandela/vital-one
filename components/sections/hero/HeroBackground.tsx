export default function HeroBackground() {
  return (
    <>
      {/* Gradient principal */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1F4D] via-[#0C2E66] to-[#00A8D6]" />

      {/* Glow superior */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[140px]" />

      {/* Glow inferior */}
      <div className="absolute bottom-[-120px] right-[-120px] h-[500px] w-[500px] rounded-full bg-cyan-300/20 blur-[180px]" />

      {/* Glow detrás del producto */}
      <div className="absolute right-[10%] top-1/2 h-[650px] w-[650px] -translate-y-1/2 rounded-full bg-cyan-400/15 blur-[180px]" />

      {/* Círculos decorativos */}
      <div className="absolute right-[8%] top-[12%] h-[700px] w-[700px] rounded-full border border-cyan-400/10" />

      <div className="absolute right-[13%] top-[18%] h-[520px] w-[520px] rounded-full border border-cyan-400/10" />

      <div className="absolute right-[18%] top-[24%] h-[340px] w-[340px] rounded-full border border-cyan-400/10" />

      {/* Puntos decorativos izquierda */}
      <div className="absolute left-16 top-1/3 grid grid-cols-7 gap-3 opacity-20">
        {Array.from({ length: 49 }).map((_, i) => (
          <span
            key={i}
            className="h-1 w-1 rounded-full bg-cyan-300"
          />
        ))}
      </div>

      {/* Puntos decorativos derecha */}
      <div className="absolute bottom-40 right-24 grid grid-cols-6 gap-3 opacity-20">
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

