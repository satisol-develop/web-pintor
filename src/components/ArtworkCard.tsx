import { useI18n } from '../i18n/I18nContext'
import type { Artwork } from '../types'
import { ExternalLink } from 'lucide-react'

interface Props {
  artwork: Artwork
  onInquire: (artwork: Artwork) => void
  onOpenLightbox: (artwork: Artwork) => void
}

export default function ArtworkCard({ artwork, onInquire, onOpenLightbox }: Props) {
  const { t, lang } = useI18n()

  return (
    <article className="group relative bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
      <button
        onClick={() => onOpenLightbox(artwork)}
        className="block w-full overflow-hidden cursor-pointer"
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={artwork.imageUrl}
            alt={artwork.title[lang]}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </button>

      <div className="p-4 space-y-3">
        <button
          onClick={() => onOpenLightbox(artwork)}
          className="text-left w-full"
        >
          <h3 className="font-serif font-semibold text-base leading-tight group-hover:opacity-60 transition-opacity">
            {artwork.title[lang]}
          </h3>
        </button>

        <div className="flex items-center gap-2 text-xs text-ink/50">
          <span>{artwork.year}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-block px-2 py-0.5 bg-ink/5 rounded-full font-medium">
            {artwork.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${
              artwork.status === 'available'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-ink/5 text-ink/40 border border-ink/10'
            }`}
          >
            {artwork.status === 'available' ? t('card.available') : t('card.private')}
          </span>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            onClick={() => onInquire(artwork)}
            className="flex-1 text-xs uppercase tracking-wider font-medium py-2 border border-ink/20 rounded-sm hover:bg-ink hover:text-paper transition-colors"
          >
            {t('card.inquire')}
          </button>

          {artwork.wallapopUrl && (
            <a
              href={artwork.wallapopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs uppercase tracking-wider font-medium py-2 px-3 border border-ink/20 rounded-sm hover:bg-ink/5 transition-colors text-ink/60"
            >
              <ExternalLink size={12} />
              WP
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
