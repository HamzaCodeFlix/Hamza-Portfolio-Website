import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Search, Github, Globe, X, ExternalLink, Code2, Brain, Database, Server, Sparkles } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { generateSEOMeta } from '../lib/seo'
import { supabase, isDemoMode } from '../lib/supabase'

const fallbackProjects = [
  {
    id: 1,
    title: 'AI Chatbot with RAG',
    description: 'Intelligent chatbot using LangChain and ChromaDB vector database for contextual question answering. Features document ingestion, semantic search, and streaming responses.',
    category: 'RAG/LLM',
    tags: ['Python', 'LangChain', 'OpenAI', 'ChromaDB', 'FastAPI'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Customer Support AI Agent',
    description: 'Autonomous AI agent for handling customer support queries with natural language understanding, ticket classification, and automated response generation.',
    category: 'AI/ML',
    tags: ['Python', 'LLM', 'RAG', 'React', 'FastAPI'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Full Stack CRM System',
    description: 'Complete customer relationship management system with user authentication, contact management, deal tracking, and analytics dashboard.',
    category: 'Full Stack',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Supabase', 'Tailwind'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: true,
  },
  {
    id: 4,
    title: 'ML Prediction System',
    description: 'End-to-end machine learning pipeline for real-time predictions with automated model training, feature engineering, and performance monitoring.',
    category: 'AI/ML',
    tags: ['TensorFlow', 'Scikit-learn', 'React', 'FastAPI', 'Docker'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: true,
  },
  {
    id: 5,
    title: 'FastAPI Microservice',
    description: 'Scalable microservice architecture with FastAPI including JWT authentication, rate limiting, caching, and comprehensive API documentation.',
    category: 'Backend',
    tags: ['FastAPI', 'Redis', 'Docker', 'PostgreSQL', 'Nginx'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'Data Analytics Dashboard',
    description: 'Interactive data visualization dashboard with real-time charts, statistical analysis, and automated reporting for business intelligence.',
    category: 'Data Science',
    tags: ['Python', 'Pandas', 'Plotly', 'React', 'FastAPI'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: false,
  },
  {
    id: 7,
    title: 'AI Content Generator',
    description: 'Automated content generation tool using GPT models with custom prompt templates, SEO optimization, and multi-format output support.',
    category: 'RAG/LLM',
    tags: ['Python', 'OpenAI', 'LangChain', 'React', 'FastAPI'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: false,
  },
  {
    id: 8,
    title: 'E-Commerce API',
    description: 'Complete e-commerce REST API with product management, cart functionality, order processing, payment integration, and inventory management.',
    category: 'Backend',
    tags: ['FastAPI', 'PostgreSQL', 'Stripe', 'JWT', 'Redis'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: false,
  },
  {
    id: 9,
    title: 'Sentiment Analysis Tool',
    description: 'Real-time sentiment analysis application for social media monitoring with multilingual support, trend visualization, and alert system.',
    category: 'AI/ML',
    tags: ['Python', 'NLTK', 'Transformers', 'React', 'FastAPI'],
    github: 'https://github.com/HamzaCodeFlix',
    demo: '#',
    featured: false,
  },
]

const categoryIcons = {
  'AI/ML': Brain,
  'RAG/LLM': Sparkles,
  'Full Stack': Code2,
  'Backend': Server,
  'Data Science': Database,
}

const defaultProjectsSettings = {
  hero_overline: 'Portfolio',
  hero_title: 'My Projects',
  hero_description: 'A showcase of real-world applications in AI, machine learning, and full-stack development.',
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [projects, setProjects] = useState(fallbackProjects)
  const [loading, setLoading] = useState(false)
  const [pageSettings, setPageSettings] = useState(defaultProjectsSettings)

  useEffect(() => {
    if (isDemoMode || !supabase) return
    let isMounted = true

    const fetchData = async () => {
      setLoading(true)
      const [projectsRes, settingsRes] = await Promise.all([
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('projects_settings').select('*').order('created_at', { ascending: false }).limit(1),
      ])

      if (!projectsRes.error && projectsRes.data && projectsRes.data.length > 0 && isMounted) {
        const mappedProjects = projectsRes.data.map((project) => ({
          id: project.id,
          title: project.title,
          description: project.description,
          category: project.category,
          tags: project.technologies || [],
          github: project.github_url,
          demo: project.live_url,
          featured: project.featured,
        }))
        setProjects(mappedProjects)
      }

      if (!settingsRes.error && settingsRes.data && settingsRes.data.length > 0 && isMounted) {
        setPageSettings((prev) => ({ ...prev, ...settingsRes.data[0] }))
      }

      setLoading(false)
    }

    fetchData()
    return () => {
      isMounted = false
    }
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((project) => project.category).filter(Boolean)))
    return ['All', ...unique]
  }, [projects])

  const heroTitle = pageSettings.hero_title || 'My Projects'
  const heroTitleLead = heroTitle.split(' ').slice(0, -1).join(' ') || heroTitle
  const heroTitleTail = heroTitle.split(' ').slice(-1).join(' ') || 'Projects'

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
               (project.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
               (project.tags || []).some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const seo = generateSEOMeta({
    title: 'Projects',
    description: 'Explore Muhammad Hamza portfolio of AI, machine learning, RAG, LLM, and full-stack development projects.',
    path: '/projects',
  })

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.meta[0].content} />
        <link rel="canonical" href={seo.meta[11].href} />
      </Helmet>

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 to-transparent" />
        <div className="container-custom relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-accent font-medium mb-2">{pageSettings.hero_overline}</p>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                {heroTitleLead}{' '}
                <span className="gradient-text">{heroTitleTail}</span>
              </h1>
              <p className="text-gray-400 text-lg">
                {pageSettings.hero_description}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row gap-4 mb-12">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500/50 transition-colors"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="glass overflow-hidden group hover:bg-white/10 transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="h-48 bg-gradient-to-br from-primary-900/50 to-accent/20 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                    {(() => {
  const IconComponent = categoryIcons[project.category]
  return IconComponent ? <IconComponent className="w-16 h-16 text-primary-400/50 relative z-10 group-hover:scale-110 transition-transform" /> : null
})()}
                    {project.featured && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-accent/20 text-accent text-xs rounded-full font-medium border border-accent/30">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-accent font-medium">{project.category}</span>
                    </div>
                    <h3 className="font-semibold text-xl mb-2 group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {(project.tags || []).slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 text-xs rounded-md bg-primary-500/10 text-primary-400 border border-primary-500/20">
                          {tag}
                        </span>
                      ))}
                      {(project.tags || []).length > 3 && (
                        <span className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-400">
                          +{(project.tags || []).length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {loading && (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg">Loading projects...</p>
            </div>
          )}

          {!loading && filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <Code2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No projects found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-48 bg-gradient-to-br from-primary-900/50 to-accent/20 rounded-xl flex items-center justify-center mb-6">
              {(() => {
  const IconComponent = categoryIcons[selectedProject.category]
  return IconComponent ? <IconComponent className="w-20 h-20 text-primary-400/50" /> : null
})()}
              </div>

              <span className="text-sm text-accent font-medium">{selectedProject.category}</span>
              <h2 className="text-2xl font-bold mt-2 mb-4">{selectedProject.title}</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">{selectedProject.description}</p>

              <div className="mb-6">
                <h4 className="font-semibold mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {(selectedProject.tags || []).map((tag) => (
                    <span key={tag} className="px-3 py-1 text-sm rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    View Code
                  </a>
                )}
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
