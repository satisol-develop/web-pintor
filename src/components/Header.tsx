import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import type { Language } from '../types'

const languages: { code: Language; label: string }[] = [
  { code: 'eu', label: 'EU' },
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
]

const navLinks = ['home', 'gallery', 'about', 'contact'] as const

interface Props {
  onContactOpen: () => void
}

export default function Header({ onContactOpen }: Props) {
  const { t, lang, setLang } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (id === 'contact') {
      onContactOpen()
      return
    }
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur-md border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">

          <button onClick={() => scrollTo('home')} className="text-xl sm:text-2xl font-serif font-bold tracking-tight hover:opacity-70 transition-opacity">
            Mikel Artetxe
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-sm uppercase tracking-widest hover:opacity-50 transition-opacity"
              >
                {t(`nav.${id}`)}
              </button>
            ))}
            <div className="flex items-center gap-1 ml-4 pl-4 border-l border-ink/10">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`text-xs font-medium px-2 py-1 rounded transition-colors ${
                    lang === l.code
                      ? 'bg-ink text-paper'
                      : 'text-ink/50 hover:text-ink hover:bg-ink/5'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </nav>

          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-ink/5 bg-paper">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="block w-full text-left text-sm uppercase tracking-widest py-2 hover:opacity-50 transition-opacity"
              >
                {t(`nav.${id}`)}
              </button>
            ))}
            <div className="flex items-center gap-2 pt-3 border-t border-ink/10">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`text-xs font-medium px-3 py-1.5 rounded transition-colors ${
                    lang === l.code
                      ? 'bg-ink text-paper'
                      : 'text-ink/50 hover:text-ink'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
