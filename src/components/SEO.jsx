import { Helmet } from 'react-helmet-async'

const SEO = () => {
  const title = 'ELAY DIGITAL | Premium Digital Agency — Web, Branding, Motion & Marketing'
  const description = 'ELAY DIGITAL is a premium creative technology agency crafting futuristic websites, motion design, branding, interior design, social media, and digital marketing experiences for ambitious brands.'
  const url = 'https://elaydigital.com/'
  const image = 'https://elaydigital.com/og-image.jpg'

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}

export default SEO
