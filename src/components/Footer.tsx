import { ExternalLink } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'

const socialLinks = [
  { label: 'Facebook', url: 'https://facebook.com' },
  { label: 'Instagram', url: 'https://instagram.com' },
  { label: 'Wallapop', url: 'https://es.wallapop.com' },
]

interface Props {
  onOpenLegal: () => void
}

export default function Footer({ onOpenLegal }: Props) {
  const { t } = useI18n()

  return (
    <footer className="border-t border-ink/5 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        <div className="flex items-center gap-6">
          <span className="text-xs uppercase tracking-widest text-ink/30">{t('footer.social')}</span>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink/40 hover:text-ink transition-colors"
            >
              {link.label}
              <ExternalLink size={12} />
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-ink/40">
          <p>&copy; {new Date().getFullYear()} Mikel Artetxe. {t('footer.rights')}.</p>
          <button
            onClick={onOpenLegal}
            className="hover:text-ink/60 transition-colors underline underline-offset-2"
          >
            {t('legal.link')}
          </button>
        </div>
      </div>
    </footer>
  )
}
