import { useEffect, useCallback } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function LegalModal({ isOpen, onClose }: Props) {
  const { t } = useI18n()

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-paper rounded-sm shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-paper z-10 flex items-center justify-between p-4 sm:p-6 border-b border-ink/5">
          <h2 className="text-xl font-serif font-bold">{t('legal.title')}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-ink/5 rounded-full transition-colors"
            aria-label={t('legal.close')}
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-8 text-sm leading-relaxed text-ink/80">
          <section>
            <h3 className="text-base font-serif font-semibold text-ink mb-3">{t('legal.privacyTitle')}</h3>
            <p>{t('legal.privacyText')}</p>
          </section>

          <section>
            <h3 className="text-base font-serif font-semibold text-ink mb-3">{t('legal.cookiesTitle')}</h3>
            <p>{t('legal.cookiesText')}</p>
          </section>

          <section className="text-xs text-ink/40 border-t border-ink/5 pt-4">
            <p>Mikel Artetxe · {new Date().getFullYear()}</p>
          </section>
        </div>
      </div>
    </div>
  )
}
