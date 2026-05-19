export const siteConfig = {
  name: 'Muhammad Hamza',
  title: 'AI Engineer | Machine Learning Engineer | Full Stack Developer',
  description: 'Muhammad Hamza is a BS Artificial Intelligence student at Barani Institute of Information and Technology in Pakistan specializing in Machine Learning, RAG systems, LLM applications, and Full Stack Development.',
  url: 'https://your-domain.netlify.app',
  ogImage: '/og-image.png',
  links: {
    github: 'https://github.com/HamzaCodeFlix',
    linkedin: 'https://www.linkedin.com/in/muhammadhamzacoder/',
    youtube: 'https://www.youtube.com/@HamzaCodeFlix',
    instagram: 'https://www.instagram.com/hamzacodeflix',
    whatsapp: 'https://wa.me/923365737384',
    email: 'mailto:hamzacodeflix@gmail.com',
    phone: 'tel:+923365737384',
  },
  keywords: [
    'AI Engineer in Pakistan',
    'Machine Learning Engineer',
    'RAG Developer',
    'LLM Developer',
    'Full Stack Developer Pakistan',
    'FastAPI Developer',
    'Python Developer',
    'AI Agent Developer',
    'Muhammad Hamza',
    'HamzaCodeFlix',
  ],
}

export function generateSEOMeta({ title, description, path = '' }) {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} - ${siteConfig.title}`
  const fullDescription = description || siteConfig.description
  const url = `${siteConfig.url}${path}`

  return {
    title: fullTitle,
    meta: [
      { name: 'description', content: fullDescription },
      { name: 'keywords', content: siteConfig.keywords.join(', ') },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: fullDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:image', content: `${siteConfig.url}${siteConfig.ogImage}` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: fullDescription },
      { name: 'twitter:image', content: `${siteConfig.url}${siteConfig.ogImage}` },
      { rel: 'canonical', href: url },
    ],
  }
}

export const structuredData = {
  person: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Muhammad Hamza',
    jobTitle: 'AI Engineer & Full Stack Developer',
    description: 'BS Artificial Intelligence student at Barani Institute of Information and Technology specializing in ML, RAG, LLMs, and Full Stack Development',
    url: siteConfig.url,
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.youtube,
      siteConfig.links.instagram,
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PK',
    },
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'RAG Systems',
      'Large Language Models',
      'Full Stack Development',
      'Python',
      'FastAPI',
      'React',
    ],
  },
  professionalService: {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'HamzaCodeFlix - AI & Development Services',
    provider: {
      '@type': 'Person',
      name: 'Muhammad Hamza',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Pakistan',
    },
    serviceType: [
      'AI Agent Development',
      'RAG Systems Development',
      'LLM Integration',
      'Machine Learning Solutions',
      'Full Stack Web Development',
      'FastAPI Backend Development',
    ],
  },
}
