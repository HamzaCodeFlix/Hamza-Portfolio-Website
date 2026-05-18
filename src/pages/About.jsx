import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Download, GraduationCap, Award, Target, Users, Lightbulb, Code2, Brain, Rocket } from 'lucide-react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import { generateSEOMeta } from '../lib/seo'
import { supabase, isDemoMode } from '../lib/supabase'

const education = [
  {
    degree: 'BS Artificial Intelligence',
    institution: 'Barani Institute of Information and Technology',
    period: '2024 - Present',
    description: 'Specializing in Machine Learning, Deep Learning, Natural Language Processing, and Computer Vision.',
  },
]

const skills = [
  { name: 'Machine Learning', level: 95, icon: Brain },
  { name: 'Deep Learning', level: 90, icon: Brain },
  { name: 'RAG Systems', level: 92, icon: Code2 },
  { name: 'LLM Integration', level: 88, icon: Code2 },
  { name: 'React.js / Frontend', level: 85, icon: Code2 },
  { name: 'FastAPI / Backend', level: 90, icon: Code2 },
  { name: 'Python', level: 95, icon: Code2 },
  { name: 'Data Science', level: 85, icon: Brain },
]

const strengths = [
  { icon: Lightbulb, title: 'Problem Solving', desc: 'Analytical approach to complex AI and software challenges.' },
  { icon: Target, title: 'Goal Oriented', desc: 'Focused on delivering results that exceed expectations.' },
  { icon: Users, title: 'Collaboration', desc: 'Effective team player with strong communication skills.' },
  { icon: Rocket, title: 'Fast Learner', desc: 'Quickly adapts to new technologies and frameworks.' },
]

const defaultProfile = {
  full_name: 'Muhammad Hamza',
  title: 'AI Engineer & Developer',
  profile_image_url: 'https://xheiowxundhequaxsski.supabase.co/storage/v1/object/public/avatars/WhatsApp%20Image%202026-05-17%20at%205.21.51%20PM.jpeg',
  about_image_url: '',
}

const defaultAboutSettings = {
  hero_overline: 'Get To Know Me',
  hero_title: 'About Me',
  hero_description: 'A passionate AI engineer dedicated to building intelligent systems and modern web applications.',
  about_heading: 'AI Engineer & Developer',
  about_paragraph_1: 'Muhammad Hamza is a passionate BS Artificial Intelligence student from Pakistan with expertise in AI engineering, machine learning, RAG systems, LLM applications, full stack development, and deployment-ready software solutions.',
  about_paragraph_2: 'With hands-on experience in TensorFlow, PyTorch, LangChain, and modern web frameworks, I build end-to-end solutions that bridge cutting-edge AI research with practical applications.',
  about_paragraph_3: 'My mission is to leverage artificial intelligence to solve real-world problems, create intelligent automation, and deliver scalable software products that make a difference.',
  about_image_url: '',
}

export default function About() {
  const [profile, setProfile] = useState(defaultProfile)
  const [aboutSettings, setAboutSettings] = useState(defaultAboutSettings)

  useEffect(() => {
    if (isDemoMode || !supabase) return
    let isMounted = true

    const fetchData = async () => {
      const [profileRes, aboutRes] = await Promise.all([
        supabase.from('profiles').select('full_name, title, profile_image_url').limit(1),
        supabase.from('about_settings').select('*').order('created_at', { ascending: false }).limit(1),
      ])

      if (!profileRes.error && profileRes.data && profileRes.data.length > 0 && isMounted) {
        setProfile((prev) => ({ ...prev, ...profileRes.data[0] }))
      }

      if (!aboutRes.error && aboutRes.data && aboutRes.data.length > 0 && isMounted) {
        setAboutSettings((prev) => ({ ...prev, ...aboutRes.data[0] }))
      }
    }

    fetchData()
    return () => {
      isMounted = false
    }
  }, [])

  const displayName = profile.full_name || defaultProfile.full_name
  const displayTitle = aboutSettings.about_heading || profile.title || defaultProfile.title
  const profileInitial = displayName.trim().charAt(0) || 'H'
  const profileImage = profile.profile_image_url || defaultProfile.profile_image_url
  const aboutImage = aboutSettings.about_image_url || profileImage
  const heroTitle = aboutSettings.hero_title || 'About Me'
  const heroTitleLead = heroTitle.split(' ').slice(0, -1).join(' ') || heroTitle
  const heroTitleTail = heroTitle.split(' ').slice(-1).join(' ') || 'Me'

  const seo = generateSEOMeta({
    title: 'About',
    description: 'Learn about Muhammad Hamza - AI Engineer, ML Engineer, and Full Stack Developer from Pakistan.',
    path: '/about',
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
              <p className="text-accent font-medium mb-2">{aboutSettings.hero_overline}</p>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                {heroTitleLead}{' '}
                <span className="gradient-text">{heroTitleTail}</span>
              </h1>
              <p className="text-gray-400 text-lg">
                {aboutSettings.hero_description}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bio Section */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="relative">
                <div className="aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden gradient-border p-1">
                  <div className="w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br from-primary-900/50 to-accent/20 flex items-center justify-center">
                    {aboutImage ? (
                      <img
                        src={aboutImage}
                        alt={displayName}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="text-9xl font-bold gradient-text mb-4">{profileInitial}</div>
                        <p className="text-gray-400">{displayName}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-accent/20 rounded-3xl blur-3xl -z-10" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="space-y-6">
                <h2 className="text-3xl font-display font-bold">
                  {displayTitle.split('|')[0]?.trim() || 'AI Engineer'}{' '}
                  <span className="gradient-text">Developer</span>
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  {aboutSettings.about_paragraph_1}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  {aboutSettings.about_paragraph_2}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  {aboutSettings.about_paragraph_3}
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Link to="/resume" className="btn-primary flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download CV
                  </Link>
                  <Link to="/contact" className="btn-secondary">
                    Contact Me
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent font-medium mb-2">My Journey</p>
              <h2 className="text-4xl font-display font-bold">
                Education & <span className="gradient-text">Experience</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-8">
            {education.map((item, index) => (
              <ScrollReveal key={item.degree} delay={index * 0.1}>
                <div className="glass p-8 relative group hover:bg-white/10 transition-all">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 to-accent rounded-l-2xl" />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent/20 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-1">{item.degree}</h3>
                      <p className="text-accent text-sm mb-2">{item.institution} • {item.period}</p>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent font-medium mb-2">My Expertise</p>
              <h2 className="text-4xl font-display font-bold">
                Technical <span className="gradient-text">Skills</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <ScrollReveal key={skill.name} delay={index * 0.05}>
                <div className="glass p-6 hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <skill.icon className="w-5 h-5 text-primary-400" />
                    <span className="font-semibold">{skill.name}</span>
                    <span className="ml-auto text-accent font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-primary-500 to-accent rounded-full"
                    />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-accent font-medium mb-2">Why Me</p>
              <h2 className="text-4xl font-display font-bold">
                Personal <span className="gradient-text">Strengths</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((strength, index) => (
              <ScrollReveal key={strength.title} delay={index * 0.1}>
                <div className="glass p-8 text-center hover:bg-white/10 transition-all group hover:-translate-y-2">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <strength.icon className="w-8 h-8 text-primary-400" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{strength.title}</h3>
                  <p className="text-gray-400 text-sm">{strength.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
