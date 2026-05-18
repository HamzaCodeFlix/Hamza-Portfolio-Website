import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-router-dom'
import {
  Github,
  Linkedin,
  Youtube,
  Instagram,
  MessageCircle,
  Phone,
  Download,
  ArrowRight,
  Code2,
  Brain,
  Globe,
  Zap,
  ChevronDown,
  Bot,
  Database,
  Server,
  FileCode,
  BarChart3,
  Workflow,
  Cloud,
} from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import ScrollReveal from '../components/ScrollReveal'
import AnimatedCounter from '../components/AnimatedCounter'
import ParticleBackground from '../components/ParticleBackground'
import ReviewForm from '../components/ReviewForm'
import { siteConfig, generateSEOMeta, structuredData } from '../lib/seo'
import { supabase, isDemoMode } from '../lib/supabase'

const socialIconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Instagram: Instagram,
  WhatsApp: MessageCircle,
}

const socialColorMap = {
  GitHub: 'hover:text-white',
  LinkedIn: 'hover:text-blue-400',
  YouTube: 'hover:text-red-400',
  Instagram: 'hover:text-pink-400',
  WhatsApp: 'hover:text-green-400',
}

const defaultSocialLinks = [
  { icon: Github, href: siteConfig.links.github, label: 'GitHub', color: 'hover:text-white' },
  { icon: Linkedin, href: siteConfig.links.linkedin, label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: Youtube, href: siteConfig.links.youtube, label: 'YouTube', color: 'hover:text-red-400' },
  { icon: Instagram, href: siteConfig.links.instagram, label: 'Instagram', color: 'hover:text-pink-400' },
  { icon: MessageCircle, href: siteConfig.links.whatsapp, label: 'WhatsApp', color: 'hover:text-green-400' },
]

const defaultHomeStats = [
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 20, suffix: '+', label: 'AI Models Built' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
  { value: 3, suffix: '+', label: 'Years Experience' },
]

const defaultHomeSettings = {
  hero_overline: "Hello, I'm",
  hero_headline: 'Muhammad Hamza',
  hero_highlight: 'Hamza',
  hero_subheadline: 'AI Engineer | Machine Learning Engineer | Full Stack Developer',
  hero_description: 'Building intelligent AI systems, modern web applications, and scalable automation solutions.',
  hero_image_url: '',
  cta_primary_label: 'Hire Me',
  cta_primary_link: 'mailto:hamzacodeflix@gmail.com',
  cta_secondary_label: 'Download CV',
  cta_secondary_link: '/resume',
  show_stats: true,
  show_services: true,
  show_projects: true,
  show_reviews: true,
}

const defaultTypewriterTitles = [
  'AI Engineer',
  'Machine Learning Engineer',
  'Full Stack Developer',
  'RAG & LLM Specialist',
]

const serviceIconMap = {
  Bot,
  Database,
  Brain,
  BarChart3,
  Code2,
  Server,
  FileCode,
  Workflow,
  Cloud,
}

const defaultFeaturedServices = [
  { icon: Brain, title: 'AI Agent Development', desc: 'Intelligent autonomous agents powered by LLMs and RAG systems.' },
  { icon: Code2, title: 'Full Stack Development', desc: 'Modern web applications with React, FastAPI, and cloud deployment.' },
  { icon: Zap, title: 'RAG Systems', desc: 'Retrieval-Augmented Generation with vector databases and embeddings.' },
  { icon: Globe, title: 'LLM Integration', desc: 'Custom LLM solutions with LangChain, prompt engineering, and fine-tuning.' },
]

const defaultFeaturedProjects = [
  {
    title: 'AI Chatbot with RAG',
    desc: 'Intelligent chatbot using LangChain and vector databases for contextual responses.',
    tags: ['Python', 'LangChain', 'OpenAI', 'ChromaDB'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Customer Support AI Agent',
    desc: 'Autonomous AI agent for handling customer queries with natural language understanding.',
    tags: ['FastAPI', 'LLM', 'RAG', 'React'],
    github: '#',
    demo: '#',
  },
  {
    title: 'ML Prediction System',
    desc: 'End-to-end machine learning pipeline with real-time predictions and analytics dashboard.',
    tags: ['TensorFlow', 'Scikit-learn', 'React', 'FastAPI'],
    github: '#',
    demo: '#',
  },
]


const defaultProfile = {
  full_name: 'Muhammad Hamza',
  title: 'AI Engineer | Machine Learning Engineer | Full Stack Developer | RAG & LLM Specialist',
  bio_short: 'Building intelligent AI systems, modern web applications, and scalable automation solutions.',
  profile_image_url: 'https://xheiowxundhequaxsski.supabase.co/storage/v1/object/public/avatars/WhatsApp%20Image%202026-05-17%20at%205.21.51%20PM.jpeg',
  email: 'hamzacodeflix@gmail.com',
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export default function Home() {
  const [profile, setProfile] = useState(defaultProfile)
  const [socialLinks, setSocialLinks] = useState(defaultSocialLinks)
  const [featuredServices, setFeaturedServices] = useState(defaultFeaturedServices)
  const [featuredProjects, setFeaturedProjects] = useState(defaultFeaturedProjects)
  const [reviews, setReviews] = useState([])
  const [homeSettings, setHomeSettings] = useState(defaultHomeSettings)
  const [typewriterTitles, setTypewriterTitles] = useState(defaultTypewriterTitles)
  const [homeStats, setHomeStats] = useState(defaultHomeStats)
  const [reviewModalOpen, setReviewModalOpen] = useState(false)

  useEffect(() => {
    if (isDemoMode || !supabase) return
    let isMounted = true

    const fetchData = async () => {
      const [
        profileRes,
        socialRes,
        servicesRes,
        projectsRes,
        reviewsRes,
        homeSettingsRes,
        homeTitlesRes,
        homeStatsRes,
      ] = await Promise.all([
        supabase.from('profiles').select('full_name, title, bio_short, email, profile_image_url, cv_url, updated_at').limit(1),
        supabase.from('social_links').select('platform, url'),
        supabase.from('services').select('*').order('order_index'),
        supabase.from('projects').select('*').eq('featured', true).order('created_at', { ascending: false }).limit(3),
        supabase
          .from('reviews')
          .select('name, role, company, content, rating')
          .eq('status', 'approved')
          .order('is_featured', { ascending: false })
          .order('created_at', { ascending: false })
          .limit(3),
        supabase.from('home_settings').select('*').order('created_at', { ascending: false }).limit(1),
        supabase.from('home_typewriter_titles').select('title').order('order_index'),
        supabase.from('home_stats').select('label, value, suffix, order_index').order('order_index'),
      ])

      if (isMounted && !profileRes.error && profileRes.data && profileRes.data.length > 0) {
        setProfile((prev) => ({ ...prev, ...profileRes.data[0] }))
      }

      if (isMounted && !socialRes.error && socialRes.data && socialRes.data.length > 0) {
        const mappedSocial = socialRes.data
          .map((link) => {
            const Icon = socialIconMap[link.platform]
            if (!Icon || !link.url) return null
            return {
              icon: Icon,
              href: link.url,
              label: link.platform,
              color: socialColorMap[link.platform] || 'hover:text-white',
            }
          })
          .filter(Boolean)

        if (mappedSocial.length > 0) setSocialLinks(mappedSocial)
      }

      if (isMounted && !servicesRes.error && servicesRes.data && servicesRes.data.length > 0) {
        const mappedServices = servicesRes.data.slice(0, 4).map((service) => ({
          id: service.id,
          title: service.title,
          desc: service.description || '',
          icon: serviceIconMap[service.icon] || Code2,
        }))
        if (mappedServices.length > 0) setFeaturedServices(mappedServices)
      }

      if (isMounted && !projectsRes.error && projectsRes.data && projectsRes.data.length > 0) {
        const mappedProjects = projectsRes.data.map((project) => ({
          id: project.id,
          title: project.title,
          desc: project.description,
          tags: project.technologies || [],
          github: project.github_url,
          demo: project.live_url,
        }))
        if (mappedProjects.length > 0) setFeaturedProjects(mappedProjects)
      }

      if (isMounted && !reviewsRes.error && reviewsRes.data && reviewsRes.data.length > 0) {
        const mappedReviews = reviewsRes.data.map((review) => ({
          name: review.name,
          role: [review.role, review.company].filter(Boolean).join(' · '),
          content: review.content,
          rating: review.rating,
        }))
        if (mappedReviews.length > 0) setReviews(mappedReviews)
      }

      if (isMounted && !homeSettingsRes.error && homeSettingsRes.data && homeSettingsRes.data.length > 0) {
        setHomeSettings((prev) => ({ ...prev, ...homeSettingsRes.data[0] }))
      }

      if (isMounted && !homeTitlesRes.error && homeTitlesRes.data && homeTitlesRes.data.length > 0) {
        const titles = homeTitlesRes.data.map((item) => item.title).filter(Boolean)
        if (titles.length > 0) setTypewriterTitles(titles)
      }

      if (isMounted && !homeStatsRes.error && homeStatsRes.data && homeStatsRes.data.length > 0) {
        const mappedStats = homeStatsRes.data.map((stat) => ({
          label: stat.label,
          value: stat.value,
          suffix: stat.suffix || '',
          order_index: stat.order_index || 0,
        }))
        setHomeStats(mappedStats)
      }
    }

    fetchData()
    return () => {
      isMounted = false
    }
  }, [])

  const mailtoLink = profile.email ? `mailto:${profile.email}` : siteConfig.links.email
  const profileImage = profile.profile_image_url || defaultProfile.profile_image_url
  const cvUrl = profile.cv_url
    ? `${profile.cv_url}?download=1&t=${new Date(profile.updated_at || Date.now()).getTime()}`
    : null
  const displayName = profile.full_name || defaultProfile.full_name
  const heroHeadline = homeSettings.hero_headline || displayName
  const heroHighlight = (homeSettings.hero_highlight || '').trim()
  const heroOverline = homeSettings.hero_overline || "Hello, I'm"
  const heroSubheadline = homeSettings.hero_subheadline || profile.title || defaultProfile.title
  const heroDescription = homeSettings.hero_description || profile.bio_short || defaultProfile.bio_short
  const heroImage = homeSettings.hero_image_url || profileImage

  const headlineParts = heroHighlight
    ? heroHeadline.split(new RegExp(`(${escapeRegExp(heroHighlight)})`, 'i'))
    : [heroHeadline]

  const typeSequence = (typewriterTitles.length > 0 ? typewriterTitles : [heroSubheadline || defaultTypewriterTitles[0]])
    .flatMap((title) => [title, 2000])

  const primaryCtaLabel = homeSettings.cta_primary_label || 'Hire Me'
  const primaryCtaLink = homeSettings.cta_primary_link || mailtoLink
  const secondaryCtaLabel = homeSettings.cta_secondary_label || 'Download CV'
  const secondaryCtaLink = homeSettings.cta_secondary_link || (cvUrl || '/resume')

  const showStats = homeSettings.show_stats !== false
  const showServices = homeSettings.show_services !== false
  const showProjects = homeSettings.show_projects !== false
  const showReviews = homeSettings.show_reviews !== false

  const seo = generateSEOMeta({
    title: 'Home',
    description: siteConfig.description,
    path: '/',
  })

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.meta[0].content} />
        <meta name="keywords" content={seo.meta[1].content} />
        <meta property="og:title" content={seo.meta[2].content} />
        <meta property="og:description" content={seo.meta[3].content} />
        <meta property="og:type" content={seo.meta[4].content} />
        <meta property="og:url" content={seo.meta[5].content} />
        <meta property="og:image" content={seo.meta[6].content} />
        <meta name="twitter:card" content={seo.meta[7].content} />
        <meta name="twitter:title" content={seo.meta[8].content} />
        <meta name="twitter:description" content={seo.meta[9].content} />
        <meta name="twitter:image" content={seo.meta[10].content} />
        <link rel="canonical" href={seo.meta[11].href} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData.person)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(structuredData.professionalService)}
        </script>
      </Helmet>

      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 via-transparent to-dark-bg" />

        <div className="container-custom relative z-10 pt-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
         {/* Profile Image */}
<motion.div
  initial={{ scale: 0, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.8, type: "spring" }}
  className="relative"
>
  <img
    src={heroImage}
    alt={profile.full_name || defaultProfile.full_name}
    className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover object-top border-4 border-primary shadow-2xl"
  />
</motion.div>

            {/* Hero Content */}
            <div className="text-center lg:text-left flex-1">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-accent font-medium mb-2">{heroOverline}</p>
                <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
                  {headlineParts.map((part, index) => (
                    part.toLowerCase() === heroHighlight.toLowerCase() ? (
                      <span key={index} className="gradient-text">{part}</span>
                    ) : (
                      <span key={index}>{part}</span>
                    )
                  ))}
                </h1>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="h-12 mb-6"
              >
                <TypeAnimation
                  sequence={typeSequence}
                  wrapper="span"
                  speed={50}
                  className="text-xl md:text-2xl text-gray-300 font-medium"
                  repeat={Infinity}
                />
              </motion.div>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 mb-8"
              >
                {heroDescription}
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
              >
                {primaryCtaLink?.startsWith('/') ? (
                  <Link to={primaryCtaLink} className="btn-primary flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {primaryCtaLabel}
                  </Link>
                ) : (
                  <a
                    href={primaryCtaLink}
                    className="btn-primary flex items-center gap-2"
                    target={primaryCtaLink?.startsWith('http') ? '_blank' : undefined}
                    rel={primaryCtaLink?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <Phone className="w-4 h-4" />
                    {primaryCtaLabel}
                  </a>
                )}
                {secondaryCtaLink?.startsWith('/') ? (
                  <Link to={secondaryCtaLink} className="btn-secondary flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    {secondaryCtaLabel}
                  </Link>
                ) : (
                  <a href={secondaryCtaLink} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    {secondaryCtaLabel}
                  </a>
                )}
                <Link to="/contact" className="btn-secondary flex items-center gap-2">
                  Contact Me
                </Link>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="flex gap-3 justify-center lg:justify-start"
              >
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2 + index * 0.1, type: 'spring' }}
                    className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${social.color} hover:bg-white/10 transition-all hover:scale-110`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="w-6 h-6 text-gray-500" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {showStats && (
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {homeStats.map((stat, index) => (
                <ScrollReveal key={stat.label} delay={index * 0.1}>
                  <div className="glass p-6 md:p-8 text-center hover:bg-white/10 transition-all duration-300">
                    <AnimatedCounter end={Number(stat.value) || 0} suffix={stat.suffix} />
                    <p className="text-gray-400 mt-2 text-sm">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {showServices && (
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent font-medium mb-2">What I Do</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                Featured <span className="gradient-text">Services</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Specialized in AI engineering and full-stack development, delivering cutting-edge solutions.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <div className="glass p-8 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7 text-primary-400" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <Link to="/services" className="btn-secondary inline-flex items-center gap-2">
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
      )}

      {showProjects && (
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent font-medium mb-2">Portfolio</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                Featured <span className="gradient-text">Projects</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Showcasing real-world applications of AI, machine learning, and full-stack development.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ScrollReveal key={project.title} delay={index * 0.15}>
                <div className="glass overflow-hidden group hover:bg-white/10 transition-all duration-300">
                  <div className="h-48 bg-gradient-to-br from-primary-900/50 to-accent/20 flex items-center justify-center">
                    <Code2 className="w-16 h-16 text-primary-400/50" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-xl mb-2 group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(project.tags || []).map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                          <Github className="w-4 h-4" /> Code
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                          <Globe className="w-4 h-4" /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <Link to="/projects" className="btn-secondary inline-flex items-center gap-2">
                View All Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
      )}

      {showReviews && (
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent font-medium mb-2">Testimonials</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
                Client <span className="gradient-text">Reviews</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Share your experience working with me. Your review helps others trust the process.
              </p>
              <div className="mt-6">
                <button onClick={() => setReviewModalOpen(true)} className="btn-primary">
                  Write a Review
                </button>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <ScrollReveal key={`${review.name}-${index}`} delay={index * 0.1}>
                <div className="glass p-8 relative">
                  <div className="text-6xl text-primary-500/20 absolute top-4 left-4 font-serif">"</div>
                  <p className="text-gray-300 relative z-10 mb-6 pt-8">{review.content}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center text-white font-bold">
                      {(review.name || '?')[0]}
                    </div>
                    <div>
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-sm text-gray-400">{review.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            {reviews.length === 0 && (
              <div className="glass p-8 text-center text-gray-400">
                No reviews yet. Be the first to share your feedback.
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      <ReviewForm isOpen={reviewModalOpen} onClose={() => setReviewModalOpen(false)} />

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="glass p-12 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent/10" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
                  Ready to Build Something <span className="gradient-text">Amazing?</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                  Let's collaborate on your next AI project, web application, or automation solution.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a href={mailtoLink} className="btn-primary flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Hire Me
                  </a>
                  <Link to="/contact" className="btn-secondary">
                    Get In Touch
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
