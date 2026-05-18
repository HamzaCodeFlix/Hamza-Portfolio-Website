import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Download, GraduationCap, Award, Briefcase, Code2, Brain, Database, Server, Globe, GitBranch, Terminal, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import ScrollReveal from '../components/ScrollReveal'
import { generateSEOMeta } from '../lib/seo'

const education = [
  {
    degree: 'BS Artificial Intelligence',
    institution: 'Barani Institute of Information and Technology',
    period: '2024 - Present',
    details: ['Specialization in Machine Learning & Deep Learning', 'GPA: 3.4/4.0'],
  },
]

const certifications = [
  { name: 'TensorFlow Developer Certificate', issuer: 'Google', year: '2024' },
  { name: 'Machine Learning Specialization', issuer: 'Coursera / Stanford', year: '2024' },
  { name: 'Deep Learning Specialization', issuer: 'Coursera / DeepLearning.AI', year: '2023' },
  { name: 'React & Modern Frontend Development', issuer: 'Udemy', year: '2023' },
]

const experience = [
  {
    role: 'AI Engineer & Full Stack Developer',
    company: 'Freelance / Self-Employed',
    period: '2023 - Present',
    description: 'Building AI-powered applications, RAG systems, and full-stack solutions for clients worldwide.',
    achievements: [
      'Developed 10+ AI agents and chatbots using LangChain and OpenAI',
      'Built 5+ full-stack web applications with React and FastAPI',
      'Implemented RAG systems with 95%+ accuracy in information retrieval',
    ],
  },
]

const skillCategories = [
  {
    title: 'AI & Machine Learning',
    icon: Brain,
    skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'XGBoost', 'Keras', 'Hugging Face', 'OpenCV'],
  },
  {
    title: 'LLM & RAG',
    icon: FileText,
    skills: ['LangChain', 'OpenAI API', 'RAG Architecture', 'Vector Databases', 'Prompt Engineering', 'Embeddings'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: ['Python', 'FastAPI', 'Node.js', 'REST APIs', 'JWT Auth', 'WebSockets'],
  },
  {
    title: 'Frontend Development',
    icon: Globe,
    skills: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML/CSS', 'Framer Motion', 'Responsive Design'],
  },
  {
    title: 'Database & Storage',
    icon: Database,
    skills: ['PostgreSQL', 'Supabase', 'ChromaDB', 'Redis', 'MongoDB', 'Vector Stores'],
  },
  {
    title: 'DevOps & Tools',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'Docker', 'Netlify', 'CI/CD', 'Linux'],
  },
]

export default function Resume() {
  const seo = generateSEOMeta({
    title: 'Resume',
    description: "View Muhammad Hamza's resume, education, certifications, and professional experience in AI and software development.",
  })

  const [cvUrl, setCvUrl] = useState(null)

  useEffect(() => {
    const fetchCvUrl = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('cv_url')
          .order('created_at', { ascending: false })
          .limit(1)

        if (!error && data && data.length > 0) {
          setCvUrl(data[0].cv_url)
        }
      } catch (error) {
        console.error('Error fetching CV URL:', error)
      }
    }

    fetchCvUrl()
  }, [])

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
              <p className="text-accent font-medium mb-2">My Background</p>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Resume & <span className="gradient-text">CV</span>
              </h1>
              <p className="text-gray-400 text-lg mb-8">
                A summary of my education, skills, certifications, and professional experience.
              </p>
              <a
                href={cvUrl || 'https://xheiowxundhequaxsski.supabase.co/storage/v1/object/public/cvs/Muhammad_Hamza_ATS_CV.pdf'}
                download={true}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 hover:shadow-lg hover:shadow-primary-500/50 transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Download CV / Resume
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="container-custom pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-8">
            {/* Profile Summary */}
            <ScrollReveal>
              <div className="glass p-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary-400" />
                  Profile Summary
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  AI Engineer and Full Stack Developer with expertise in machine learning, 
                  RAG systems, LLM integration, and modern web development. Passionate about 
                  building intelligent systems that solve real-world problems.
                </p>
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.1}>
              <div className="glass p-6">
                <h3 className="font-semibold text-lg mb-4">Contact</h3>
                <ul className="space-y-3 text-sm">
                  <li className="text-gray-400">📍 Rawalpindi, Pakistan</li>
                  <li className="text-gray-400">📱 +92 336 5737384</li>
                  <li className="text-gray-400">✉️ hamzacodeflix@gmail.com</li>
                  <li className="text-gray-400">🔗 github.com/HamzaCodeFlix</li>
                  <li className="text-gray-400">🔗 linkedin.com/in/muhammadhamzacoder</li>
                </ul>
              </div>
            </ScrollReveal>

            {/* Education */}
            <ScrollReveal delay={0.2}>
              <div className="glass p-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary-400" />
                  Education
                </h3>
                {education.map((edu) => (
                  <div key={edu.degree} className="mb-4 last:mb-0">
                    <h4 className="font-medium text-sm">{edu.degree}</h4>
                    <p className="text-accent text-xs">{edu.institution}</p>
                    <p className="text-gray-500 text-xs">{edu.period}</p>
                    <ul className="mt-2 space-y-1">
                      {edu.details.map((detail) => (
                        <li key={detail} className="text-gray-400 text-xs flex items-start gap-1">
                          <span className="text-accent">•</span> {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Certifications */}
            <ScrollReveal delay={0.3}>
              <div className="glass p-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary-400" />
                  Certifications
                </h3>
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="text-sm">
                      <p className="font-medium text-sm">{cert.name}</p>
                      <p className="text-gray-400 text-xs">{cert.issuer} • {cert.year}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Experience */}
            <ScrollReveal>
              <div className="glass p-8">
                <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary-400" />
                  Experience
                </h3>
                {experience.map((exp) => (
                  <div key={exp.role} className="mb-8 last:mb-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                      <h4 className="font-semibold text-lg">{exp.role}</h4>
                      <span className="text-accent text-sm">{exp.period}</span>
                    </div>
                    <p className="text-gray-400 text-sm mb-1">{exp.company}</p>
                    <p className="text-gray-300 text-sm mb-4">{exp.description}</p>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement) => (
                        <li key={achievement} className="text-sm text-gray-400 flex items-start gap-2">
                          <Code2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Skills */}
            <ScrollReveal delay={0.1}>
              <div className="glass p-8">
                <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-primary-400" />
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {skillCategories.map((category, index) => (
                    <div key={category.title}>
                      <div className="flex items-center gap-2 mb-3">
                        <category.icon className="w-4 h-4 text-accent" />
                        <h4 className="font-medium text-sm">{category.title}</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 text-xs rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Soft Skills */}
            <ScrollReveal delay={0.2}>
              <div className="glass p-8">
                <h3 className="font-semibold text-xl mb-6">Soft Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {['Communication', 'Problem Solving', 'Team Collaboration', 'Time Management', 'Adaptability', 'Critical Thinking', 'Leadership', 'Attention to Detail'].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm rounded-lg bg-white/5 text-gray-300 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </>
  )
}
