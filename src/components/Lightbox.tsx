import { useEffect, useCallback } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import type { Artwork } from '../types'
import SEO from './SEO'

interface Props {
  artwork: Artwork | null
  onClose: () => void
  onInquire: (artwork: Artwork) => void
}

export default function Lightbox({ artwork, onClose, onInquire }: Props) {
  const { t, lang } = useI18n()

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (artwork) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [artwork, handleKeyDown])

  if (!artwork) return null

  return (
    <>
      <SEO
        title={artwork.title[lang]}
        description={artwork.description?.[lang]}
        image={artwork.imageUrl}
      />
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        onClick={onClose}
      >
      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row bg-paper rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-paper/80 backdrop-blur-sm rounded-full hover:bg-paper transition-colors"
          aria-label={t('lightbox.close')}
        >
          <X size={18} />
        </button>

        <div className="md:w-3/5 bg-ink/5 flex items-center justify-center min-h-[300px]">
          <img
            src={artwork.imageUrl}
            alt={artwork.title[lang]}
            className="w-full h-full object-contain max-h-[60vh] md:max-h-[85vh]"
          />
        </div>

        <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
              {artwork.title[lang]}
            </h2>

            {artwork.description && (
              <p className="text-sm sm:text-base leading-relaxed text-ink/70">
                {artwork.description[lang]}
              </p>
            )}

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <div>
                <span className="text-ink/40 text-xs uppercase tracking-wider">{t('gallery.year')}</span>
                <p className="font-medium">{artwork.year}</p>
              </div>
              <div>
                <span className="text-ink/40 text-xs uppercase tracking-wider">{t('gallery.category')}</span>
                <p className="font-medium">{artwork.category}</p>
              </div>
              <div>
                <span className="text-ink/40 text-xs uppercase tracking-wider">{t('gallery.technique')}</span>
                <p className="font-medium">{artwork.technique}</p>
              </div>
              <div>
                <span className="text-ink/40 text-xs uppercase tracking-wider">Dimensiones</span>
                <p className="font-medium">{artwork.dimensions}</p>
              </div>
            </div>

            <span
              className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                artwork.status === 'available'
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-ink/5 text-ink/40 border border-ink/10'
              }`}
            >
              {artwork.status === 'available' ? t('card.available') : t('card.private')}
            </span>
          </div>

          <div className="mt-6 space-y-3">
            <button
              onClick={() => {
                onClose()
                onInquire(artwork)
              }}
              className="w-full py-3 text-sm uppercase tracking-wider font-medium border border-ink/20 rounded-sm hover:bg-ink hover:text-paper transition-colors"
            >
              {t('lightbox.inquire')}
            </button>

            {artwork.wallapopUrl && (
              <a
                href={artwork.wallapopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 text-sm uppercase tracking-wider font-medium text-center border border-ink/20 rounded-sm hover:bg-ink/5 transition-colors text-ink/60"
              >
                {t('card.wallapop')}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
