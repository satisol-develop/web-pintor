import { useI18n } from '../i18n/I18nContext'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&q=80)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink/70" />

      <div className="relative z-10 text-center px-4 max-w-3xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-paper mb-6 leading-tight">
          Mikel Artetxe
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-paper/80 font-serif italic leading-relaxed">
          &ldquo;{t('hero.quote')}&rdquo;
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-paper/50 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-3 bg-paper/70 rounded-full" />
        </div>
      </div>
    </section>
  )
}
