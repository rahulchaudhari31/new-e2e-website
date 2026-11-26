import { site } from './site'

const organization = {
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  foundingDate: String(site.founded),
  description: site.description,
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': organization['@id'],
  name: organization.name,
  url: organization.url,
  foundingDate: organization.foundingDate,
  description: organization.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.contact.address.line1,
    addressLocality: site.contact.address.city,
    postalCode: site.contact.address.postcode,
    addressCountry: 'GB',
  },
  email: site.contact.email,
  telephone: site.contact.phone,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: site.contact.phoneHref.replace('tel:', ''),
    contactType: 'customer service',
    email: site.contact.email,
    areaServed: 'GB',
    availableLanguage: ['English'],
  },
  sameAs: site.contact.social.map((profile) => profile.href),
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  publisher: { '@id': organization['@id'] },
  inLanguage: 'en-GB',
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#localbusiness`,
  name: site.name,
  url: site.url,
  image: `${site.url}${site.ogImage}`,
  telephone: site.contact.phone,
  email: site.contact.email,
  priceRange: '££',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.contact.address.line1,
    addressLocality: site.contact.address.city,
    postalCode: site.contact.address.postcode,
    addressCountry: 'GB',
  },
  sameAs: site.contact.social.map((profile) => profile.href),
}

export function faqSchema(items, name) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${site.url}/#faq`,
    name,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.to ? absoluteUrl(item.to) : undefined,
    })),
  }
}

export function serviceSchema(page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${site.url}${page.path}#service`,
    name: page.seo.title.split(' | ')[0],
    description: page.seo.description,
    url: `${site.url}${page.path}`,
    provider: { '@id': organization['@id'] },
    areaServed: { '@type': 'AdministrativeArea', name: site.location },
    image: absoluteUrl(page.image.src),
  }
}

function absoluteUrl(path) {
  if (/^https?:\/\//.test(path)) return path
  return `${site.url}${path.startsWith('/') ? '' : '/'}${path}`
}
