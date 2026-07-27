import { useI18n } from '../i18n/I18nContext'
import { Cookie } from 'lucide-react'

interface Props {
  onAccept: () => void
  onReject: () => void
  onOpenPolicy: () => void
}

export default function CookieBanner({ onAccept, onReject, onOpenPolicy }: Props) {
  const { t } = useI18n()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-ink text-paper p-4 shadow-lg">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie size={20} className="shrink-0 mt-0.5 opacity-60" />
          <div className="space-y-2">
            <p className="text-sm leading-relaxed text-paper/80">
              {t('cookie.message')}
            </p>
            <button
              onClick={onOpenPolicy}
              className="text-xs underline text-paper/50 hover:text-paper/80 transition-colors"
            >
              {t('cookie.policy')}
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onReject}
            className="px-4 py-2 text-xs font-medium uppercase tracking-wider border border-paper/20 text-paper/60 rounded-sm hover:bg-paper/10 hover:text-paper transition-colors"
          >
            {t('cookie.reject')}
          </button>
          <button
            onClick={onAccept}
            className="px-5 py-2 text-sm font-medium uppercase tracking-wider bg-paper text-ink rounded-sm hover:bg-paper/90 transition-colors"
          >
            {t('cookie.accept')}
          </button>
        </div>
      </div>
    </div>
  )
}
