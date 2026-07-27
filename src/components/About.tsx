import { useI18n } from '../i18n/I18nContext'

export default function About() {
  const { t } = useI18n()

  return (
    <section id="about" className="py-24 sm:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-12 text-center">
          {t('about.title')}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-[3/4] overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&q=80"
              alt="Mikel Artetxe painting in his studio"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-ink/80">
              {t('about.bio')}
            </p>
            <div className="border-l-2 border-ink/20 pl-6">
              <p className="text-base sm:text-lg leading-relaxed font-serif italic text-ink/70">
                &ldquo;{t('about.statement')}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
