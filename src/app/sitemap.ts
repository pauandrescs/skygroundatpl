import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://skygroundatpl.com'
  
  const routes = [
    '',
    '/training',
    '/training/atpl',
    '/training/cpl',
    '/training/ppl',
    '/training/ir',
    '/training/me',
    '/training/type-rating',
    '/syllabus',
    '/academies',
    '/pricing',
    '/tools/question-bank',
    '/tools/progress-tracker',
    '/tools/simulator-hub',
    '/tools/logbook',
    '/tools/flashcards',
    '/tools/analytics',
    '/company/about',
    '/company/careers',
    '/company/sustainability',
    '/company/media',
    '/company/partnerships',
    '/support/help',
    '/support/contact',
    '/support/status',
    '/support/faq'
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly' as any,
    priority: route === '' ? 1 : 0.8,
  }))
}
