import { useState, useEffect, useCallback, useRef } from 'react'
import { X, Send, CheckCircle, AlertCircle, ShieldOff } from 'lucide-react'
import emailjs from '@emailjs/browser'
import ReCAPTCHA from 'react-google-recaptcha'
import { useI18n } from '../i18n/I18nContext'
import type { Artwork } from '../types'

interface Props {
  isOpen: boolean
  onClose: () => void
  preselectedArtwork: Artwork | null
  cookiesAccepted: boolean
}

const RECAPTCHA_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY
const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const CONFIG_MISSING = !EMAILJS_SERVICE || !EMAILJS_TEMPLATE || !EMAILJS_KEY
const ARTIST_EMAIL = 'mikel@mikelartetxe.eus'

export default function ContactModal({ isOpen, onClose, preselectedArtwork, cookiesAccepted }: Props) {
  const { t, lang } = useI18n()
  const formRef = useRef<HTMLFormElement>(null)
  const recaptchaRef = useRef<ReCAPTCHA>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const showRecaptcha = cookiesAccepted && !!RECAPTCHA_KEY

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

  useEffect(() => {
    if (preselectedArtwork) {
      setSubject(preselectedArtwork.title[lang])
    }
  }, [preselectedArtwork, lang])

  const resetForm = () => {
    setName('')
    setEmail('')
    setPhone('')
    setSubject('')
    setMessage('')
    setRecaptchaToken(null)
    setStatus('idle')
    recaptchaRef.current?.reset()
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    if (showRecaptcha && !recaptchaToken) {
      setStatus('error')
      return
    }

    if (CONFIG_MISSING) {
      setStatus('error')
      return
    }

    setSending(true)
    setStatus('idle')

    try {
      await emailjs.sendForm(EMAILJS_SERVICE, EMAILJS_TEMPLATE, formRef.current, EMAILJS_KEY)
      setStatus('success')
      setTimeout(() => {
        resetForm()
        onClose()
      }, 2500)
    } catch {
      setStatus('error')
    } finally {
      setSending(false)
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg bg-paper rounded-sm shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-paper z-10 flex items-center justify-between p-4 sm:p-6 border-b border-ink/5">
          <h2 className="text-xl font-serif font-bold">{t('contact.title')}</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-ink/5 rounded-full transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          {CONFIG_MISSING && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-sm px-3 py-2 leading-relaxed">
              The contact form is in demo mode. Please email{' '}
              <a href={`mailto:${ARTIST_EMAIL}`} className="underline font-medium">{ARTIST_EMAIL}</a>
              {' '}directly.
            </div>
          )}
          <input type="hidden" name="language" value={lang} />

          <div>
            <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
              {t('contact.name')} *
            </label>
            <input
              name="from_name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2.5 border border-ink/15 rounded-sm bg-transparent text-sm focus:outline-none focus:border-ink/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
              {t('contact.email')} *
            </label>
            <input
              name="from_email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 border border-ink/15 rounded-sm bg-transparent text-sm focus:outline-none focus:border-ink/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
              {t('contact.phone')}
            </label>
            <input
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2.5 border border-ink/15 rounded-sm bg-transparent text-sm focus:outline-none focus:border-ink/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
              {t('contact.subject')} *
            </label>
            <input
              name="subject"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2.5 border border-ink/15 rounded-sm bg-transparent text-sm focus:outline-none focus:border-ink/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-ink/50 mb-1.5">
              {t('contact.message')} *
            </label>
            <textarea
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2.5 border border-ink/15 rounded-sm bg-transparent text-sm focus:outline-none focus:border-ink/50 transition-colors resize-none"
            />
          </div>

          {showRecaptcha && (
            <div className="flex justify-center">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={RECAPTCHA_KEY}
                onChange={(token) => setRecaptchaToken(token)}
                hl={lang}
              />
            </div>
          )}
          {!cookiesAccepted && (
            <div className="flex items-start gap-2 text-ink/40 px-3 py-2 text-xs leading-relaxed">
              <ShieldOff size={14} className="shrink-0 mt-0.5" />
              <span>{t('contact.recaptcha')}</span>
            </div>
          )}
          <input type="hidden" name="g-recaptcha-response" value={recaptchaToken ?? ''} />

          {status === 'success' && (
            <div className="flex items-center gap-2 text-green-700 bg-green-50 px-3 py-2 rounded-sm text-sm">
              <CheckCircle size={16} />
              {t('contact.success')}
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-700 bg-red-50 px-3 py-2 rounded-sm text-sm">
              <AlertCircle size={16} />
              {CONFIG_MISSING
                ? `Contact form not configured. Write to ${ARTIST_EMAIL}`
                : t('contact.error')}
            </div>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 text-sm uppercase tracking-wider font-medium bg-ink text-paper rounded-sm hover:bg-ink/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {sending ? (
              <span className="animate-pulse">{t('contact.send')}...</span>
            ) : (
              <>
                <Send size={14} />
                {t('contact.send')}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
