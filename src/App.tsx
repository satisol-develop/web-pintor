import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import About from './components/About'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import CookieBanner from './components/CookieBanner'
import LegalModal from './components/LegalModal'
import SEO from './components/SEO'
import type { Artwork } from './types'

const COOKIE_KEY = 'cookie_consent'
type Consent = 'accepted' | 'rejected' | null

function loadConsent(): Consent {
  if (localStorage.getItem(COOKIE_KEY) === 'accepted') return 'accepted'
  return null
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const [preselectedArtwork, setPreselectedArtwork] = useState<Artwork | null>(null)
  const [consent, setConsent] = useState<Consent>(loadConsent)
  const [legalOpen, setLegalOpen] = useState(false)

  const openContact = (artwork?: Artwork) => {
    setPreselectedArtwork(artwork ?? null)
    setContactOpen(true)
  }

  const closeContact = () => {
    setContactOpen(false)
    setPreselectedArtwork(null)
  }

  const acceptCookies = () => {
    localStorage.setItem(COOKIE_KEY, 'accepted')
    setConsent('accepted')
  }

  const rejectCookies = () => {
    setConsent('rejected')
  }

  const cookiesAccepted = consent === 'accepted'

  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      <SEO />

      <Header onContactOpen={() => openContact()} />

      <Hero />

      <Gallery onInquire={openContact} />

      <About />

      <Footer onOpenLegal={() => setLegalOpen(true)} />

      <ContactModal
        isOpen={contactOpen}
        onClose={closeContact}
        preselectedArtwork={preselectedArtwork}
        cookiesAccepted={cookiesAccepted}
      />

      <LegalModal isOpen={legalOpen} onClose={() => setLegalOpen(false)} />

      {consent === null && (
        <CookieBanner
          onAccept={acceptCookies}
          onReject={rejectCookies}
          onOpenPolicy={() => setLegalOpen(true)}
        />
      )}
    </div>
  )
}
