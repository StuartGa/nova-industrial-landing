/**
 * Global site configuration — SEO, canonical URLs, and deployment settings.
 * Update this file when forking the template for a new client.
 */
export const siteConfig = {
  name: 'Nova Industrial',
  legalName: 'Nova Industrial',
  title: 'Nova Industrial — Materiales y soluciones para construcción',
  description:
    'Distribución de materiales industriales con entregas confiables, asesoría técnica y cobertura en todo México.',
  keywords: ['industria', 'servicios', 'México', 'tu marca'],
  /** Production URL without trailing slash */
  url: 'https://stuartga.github.io/nova-industrial-landing',
  locale: 'es_MX',
  lang: 'es',
  ogImage: '/images/hero.webp',
  themeColor: '#131313',
  email: 'contacto@novaindustrial.com',
  phone: '+52-55-0000-0000',
  country: 'MX',
  /** GitHub Pages base path — must match `base` in vite.config.ts */
  basePath: '/nova-industrial-landing/',
  /** Navigation anchors that must exist in `siteContent.navigation` */
  requiredNavAnchors: ['#inicio', '#productos', '#nosotros', '#contacto'] as const,
} as const

/** Builds an absolute URL for Open Graph, JSON-LD, and canonical links. */
export function absoluteUrl(path = ''): string {
  if (!path) return siteConfig.url
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${siteConfig.url}${normalized}`
}
