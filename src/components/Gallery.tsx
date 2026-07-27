import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import artworksData from '../data/artworks.json'
import { useI18n } from '../i18n/I18nContext'
import type { Artwork } from '../types'
import ArtworkCard from './ArtworkCard'
import Lightbox from './Lightbox'

const artworks = artworksData as Artwork[]

interface Props {
  onInquire: (artwork: Artwork) => void
}

export default function Gallery({ onInquire }: Props) {
  const { t, lang } = useI18n()

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<'available' | 'private' | null>(null)
  const [filterYear, setFilterYear] = useState<number | null>(null)
  const [filterCategory, setFilterCategory] = useState<string | null>(null)
  const [filterTechnique, setFilterTechnique] = useState<string | null>(null)
  const [lightboxArtwork, setLightboxArtwork] = useState<Artwork | null>(null)

  const years = useMemo(
    () => [...new Set(artworks.map((a) => a.year))].sort((a, b) => b - a),
    []
  )
  const categories = useMemo(
    () => [...new Set(artworks.map((a) => a.category))].sort(),
    []
  )
  const techniques = useMemo(
    () => [...new Set(artworks.map((a) => a.technique))].sort(),
    []
  )

  const filtered = useMemo(() => {
    return artworks.filter((a) => {
      const titleMatch = a.title[lang].toLowerCase().includes(search.toLowerCase())
      const descMatch = a.description
        ? a.description[lang].toLowerCase().includes(search.toLowerCase())
        : false
      if (search && !titleMatch && !descMatch) return false
      if (filterYear !== null && a.year !== filterYear) return false
      if (filterCategory !== null && a.category !== filterCategory) return false
      if (filterTechnique !== null && a.technique !== filterTechnique) return false
      if (filterStatus !== null && a.status !== filterStatus) return false
      return true
    })
  }, [search, filterYear, filterCategory, filterTechnique, filterStatus, lang])

  const handleInquireFromLightbox = (artwork: Artwork) => {
    setLightboxArtwork(null)
    onInquire(artwork)
  }

  return (
    <>
      <section id="gallery" className="py-24 sm:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-12 text-center">
            {t('gallery.title')}
          </h2>

          <div className="mb-8 space-y-4">
            <div className="relative max-w-md mx-auto">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('gallery.search')}
                className="w-full pl-9 pr-3 py-2.5 border border-ink/15 rounded-sm bg-transparent text-sm focus:outline-none focus:border-ink/50 transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pb-2 border-b border-ink/5 mb-2">
              <FilterChip
                active={filterStatus === null}
                onClick={() => setFilterStatus(null)}
                label={t('gallery.filterAll')}
              />
              <FilterChip
                active={filterStatus === 'available'}
                onClick={() => setFilterStatus('available')}
                label={t('gallery.filterAvailable')}
              />
              <FilterChip
                active={filterStatus === 'private'}
                onClick={() => setFilterStatus('private')}
                label={t('gallery.filterPrivate')}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <FilterChip
                active={filterYear === null}
                onClick={() => setFilterYear(null)}
                label={t('gallery.all')}
              />
              {years.map((y) => (
                <FilterChip
                  key={y}
                  active={filterYear === y}
                  onClick={() => setFilterYear(y)}
                  label={String(y)}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((c) => (
                <FilterChip
                  key={c}
                  active={filterCategory === c}
                  onClick={() => setFilterCategory(filterCategory === c ? null : c)}
                  label={c}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {techniques.map((t) => (
                <FilterChip
                  key={t}
                  active={filterTechnique === t}
                  onClick={() => setFilterTechnique(filterTechnique === t ? null : t)}
                  label={t}
                />
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-ink/40 py-12">{t('gallery.noResults')}</p>
          ) : (
            <div className="masonry">
              {filtered.map((artwork) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  onInquire={onInquire}
                  onOpenLightbox={setLightboxArtwork}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        artwork={lightboxArtwork}
        onClose={() => setLightboxArtwork(null)}
        onInquire={handleInquireFromLightbox}
      />
    </>
  )
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
        active
          ? 'bg-ink text-paper border-ink'
          : 'border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink'
      }`}
    >
      {label}
    </button>
  )
}
