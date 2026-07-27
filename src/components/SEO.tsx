import { Helmet } from 'react-helmet-async'

interface Props {
  title?: string
  description?: string
  image?: string
}

const BASE_URL = 'https://mikelartetxe.eus'

const DEFAULT_TITLE = 'Mikel Artetxe | Visual Artist'
const DEFAULT_DESC = 'Works by Mikel Artetxe, visual artist. Oil and watercolor paintings of landscape, portrait and abstraction.'

export default function SEO({ title, description, image }: Props) {
  const fullTitle = title ? `${title} · Mikel Artetxe` : DEFAULT_TITLE
  const fullDescription = description ?? DEFAULT_DESC
  const ogImage = image ?? 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1200&q=80'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={BASE_URL} />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  )
}
