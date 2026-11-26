type CoverProps = {
  /** Sigla exibida na arte gerada. */
  short: string
  /** Matiz (0–360) das cores da arte gerada. */
  hue: number
  /** Texto pequeno no canto superior (ex.: ano). */
  label?: string | number
  /** Quando existe, a imagem substitui a arte gerada. */
  image?: { src: string; alt: string }
  className?: string
}

/** Capa de card: usa a imagem quando houver ou gera uma arte a partir da cor. */
export function Cover({ short, hue, label, image, className = '' }: CoverProps) {
  if (image) {
    return (
      <div className={`overflow-hidden rounded-2xl border border-line bg-white ${className}`}>
        <img src={image.src} alt={image.alt} className="size-full object-cover object-center" loading="lazy" />
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#141317] ${className}`} aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(110% 110% at 0% 0%, hsl(${hue} 92% 60%) 0%, transparent 58%),
            radial-gradient(90% 90% at 100% 100%, hsl(${(hue + 45) % 360} 85% 52%) 0%, transparent 62%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <span className="absolute right-5 bottom-3 font-display text-6xl font-bold tracking-tighter text-white/90 sm:text-7xl">
        {short}
      </span>
      {label && (
        <span className="absolute top-4 left-5 font-mono text-[11px] tracking-widest text-white/80 uppercase">
          {label}
        </span>
      )}
    </div>
  )
}
