import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Brain, Code2, Bot, Database, BarChart3, Server, Workflow, Cloud, FileCode, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { generateSEOMeta } from '../lib/seo'
import { supabase, isDemoMode } from '../lib/supabase'

const fallbackServices = [
  {
    icon: Bot,
    title: 'AI Agent Development',
    description: 'Build autonomous AI agents that can perform complex tasks, make decisions, and interact with users intelligently using LLMs and custom workflows.',
    features: ['Autonomous Decision Making', 'Multi-step Task Execution', 'Integration with APIs', 'Custom Agent Workflows'],
    color: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: Database,
    title: 'RAG Systems Development',
    description: 'Create Retrieval-Augmented Generation systems that combine vector databases with LLMs for accurate, context-aware responses.',
    features: ['Vector Database Integration', 'Document Chunking', 'Semantic Search', 'Context Injection'],
    color: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
  },
  {
    icon: Brain,
    title: 'LLM Integration',
    description: 'Integrate Large Language Models into your applications with custom prompting, fine-tuning, and optimization for your specific use case.',
    features: ['OpenAI/GPT Integration', 'Custom Prompt Engineering', 'Model Fine-tuning', 'Performance Optimization'],
    color: 'from-emerald-500/20 to-teal-500/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon: BarChart3,
    title: 'Machine Learning Solutions',
    description: 'End-to-end ML solutions from data preprocessing to model deployment, including predictive analytics and classification systems.',
    features: ['Predictive Modeling', 'Classification Systems', 'Data Preprocessing', 'Model Deployment'],
    color: 'from-orange-500/20 to-amber-500/20',
    iconColor: 'text-orange-400',
  },
  {
    icon: Code2,
    title: 'Full Stack Web Development',
    description: 'Modern, responsive web applications built with React, Tailwind CSS, and robust backend APIs for seamless user experiences.',
    features: ['React.js Frontend', 'Responsive Design', 'REST API Integration', 'State Management'],
    color: 'from-indigo-500/20 to-violet-500/20',
    iconColor: 'text-indigo-400',
  },
  {
    icon: Server,
    title: 'FastAPI Backend Development',
    description: 'High-performance Python backends with FastAPI, including authentication, database integration, and API documentation.',
    features: ['RESTful APIs', 'JWT Authentication', 'Database Integration', 'Auto Documentation'],
    color: 'from-red-500/20 to-rose-500/20',
    iconColor: 'text-red-400',
  },
  {
    icon: FileCode,
    title: 'REST API Development',
    description: 'Design and implement scalable REST APIs with proper documentation, versioning, and security best practices.',
    features: ['API Design', 'Authentication & Security', 'Rate Limiting', 'Version Control'],
    color: 'from-yellow-500/20 to-orange-500/20',
    iconColor: 'text-yellow-400',
  },
  {
    icon: BarChart3,
    title: 'Data Science & Analytics',
    description: 'Transform raw data into actionable insights with data visualization, statistical analysis, and reporting dashboards.',
    features: ['Data Visualization', 'Statistical Analysis', 'Reporting Dashboards', 'ETL Pipelines'],
    color: 'from-cyan-500/20 to-blue-500/20',
    iconColor: 'text-cyan-400',
  },
  {
    icon: Workflow,
    title: 'Automation Solutions',
    description: 'Streamline workflows with intelligent automation using Python scripts, API integrations, and custom tools.',
    features: ['Process Automation', 'Web Scraping', 'API Orchestration', 'Scheduled Tasks'],
    color: 'from-green-500/20 to-emerald-500/20',
    iconColor: 'text-green-400',
  },
  {
    icon: Cloud,
    title: 'Deployment & DevOps',
    description: 'Deploy applications to production with CI/CD pipelines, containerization, and cloud infrastructure setup.',
    features: ['Netlify/Vercel Deploy', 'Docker Containerization', 'CI/CD Pipelines', 'Cloud Configuration'],
    color: 'from-sky-500/20 to-blue-500/20',
    iconColor: 'text-sky-400',
  },
  {
    icon: FileCode,
    title: 'Custom CRUD Applications',
    description: 'Build custom database-driven applications with full Create, Read, Update, Delete functionality and user management.',
    features: ['Database Design', 'User Management', 'Role-based Access', 'Data Validation'],
    color: 'from-pink-500/20 to-rose-500/20',
    iconColor: 'text-pink-400',
  },
  {
    icon: MessageSquare,
    title: 'Technical Consulting',
    description: 'Expert guidance on AI strategy, technology stack selection, architecture design, and project planning.',
    features: ['Architecture Review', 'Tech Stack Selection', 'Project Planning', 'Code Review'],
    color: 'from-violet-500/20 to-purple-500/20',
    iconColor: 'text-violet-400',
  },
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
  MessageSquare,
}

const serviceFeatureMap = fallbackServices.reduce((acc, service) => {
  acc[service.title] = service.features
  return acc
}, {})

const gradientOptions = [
  'from-blue-500/20 to-cyan-500/20',
  'from-purple-500/20 to-pink-500/20',
  'from-emerald-500/20 to-teal-500/20',
  'from-orange-500/20 to-amber-500/20',
  'from-indigo-500/20 to-violet-500/20',
  'from-red-500/20 to-rose-500/20',
  'from-yellow-500/20 to-orange-500/20',
  'from-cyan-500/20 to-blue-500/20',
  'from-green-500/20 to-emerald-500/20',
  'from-sky-500/20 to-blue-500/20',
  'from-pink-500/20 to-rose-500/20',
  'from-violet-500/20 to-purple-500/20',
]

const iconColors = [
  'text-blue-400',
  'text-purple-400',
  'text-emerald-400',
  'text-orange-400',
  'text-indigo-400',
  'text-red-400',
  'text-yellow-400',
  'text-cyan-400',
  'text-green-400',
  'text-sky-400',
  'text-pink-400',
  'text-violet-400',
]

const process = [
  { step: '01', title: 'Discovery', desc: 'Understanding your requirements and project goals.' },
  { step: '02', title: 'Planning', desc: 'Creating a detailed roadmap and technical architecture.' },
  { step: '03', title: 'Development', desc: 'Building the solution with regular updates and feedback.' },
  { step: '04', title: 'Deployment', desc: 'Launching to production with monitoring and support.' },
]

export default function Services() {
  const [services, setServices] = useState(fallbackServices)

  useEffect(() => {
    if (isDemoMode || !supabase) return
    let isMounted = true

    const fetchServices = async () => {
      const { data, error } = await supabase.from('services').select('*').order('order_index')
      if (!error && data && data.length > 0 && isMounted) {
        const mappedServices = data.map((service, index) => {
          const color = gradientOptions[index % gradientOptions.length]
          const iconColor = iconColors[index % iconColors.length]
          return {
            id: service.id,
            icon: serviceIconMap[service.icon] || Code2,
            title: service.title,
            description: service.description,
            features: serviceFeatureMap[service.title] || [],
            color,
            iconColor,
          }
        })
        setServices(mappedServices)
      }
    }

    fetchServices()
    return () => {
      isMounted = false
    }
  }, [])

  const seo = generateSEOMeta({
    title: 'Services',
    description: 'Professional AI and development services including AI agents, RAG systems, LLM integration, full stack development, and more.',
    path: '/services',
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
              <p className="text-accent font-medium mb-2">What I Offer</p>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                My <span className="gradient-text">Services</span>
              </h1>
              <p className="text-gray-400 text-lg">
                Comprehensive AI and development solutions tailored to your business needs.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.05}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="glass p-8 h-full group hover:bg-white/10 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                  </div>
                  <h3 className="font-semibold text-xl mb-3">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{service.description}</p>
                  {service.features && service.features.length > 0 && (
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent font-medium mb-2">How I Work</p>
              <h2 className="text-4xl font-display font-bold">
                My <span className="gradient-text">Process</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <ScrollReveal key={item.step} delay={index * 0.1}>
                <div className="glass p-8 text-center relative group hover:bg-white/10 transition-all">
                  <div className="text-5xl font-bold gradient-text mb-4 opacity-50">{item.step}</div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary-500 to-accent" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="glass p-12 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent/10" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                  Need a Custom <span className="gradient-text">Solution?</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                  Let's discuss your project requirements and create a tailored solution that meets your goals.
                </p>
                <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                  Start a Project <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
