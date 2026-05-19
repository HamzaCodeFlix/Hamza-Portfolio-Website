import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Github, Linkedin, Youtube, Instagram, Mail, Phone, MessageCircle } from 'lucide-react'
import { siteConfig } from '../lib/seo'
import { supabase, isDemoMode } from '../lib/supabase'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

const services = [
  'AI Agent Development',
  'RAG Systems',
  'LLM Integration',
  'Full Stack Development',
  'FastAPI Backend',
]

const fallbackEmail = siteConfig.links.email.replace('mailto:', '')
const fallbackPhone = siteConfig.links.phone.replace('tel:', '')

const platformIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Instagram: Instagram,
  WhatsApp: MessageCircle,
}

const platformColors = {
  GitHub: 'hover:text-primary-400',
  LinkedIn: 'hover:text-primary-400',
  YouTube: 'hover:text-red-400',
  Instagram: 'hover:text-pink-400',
  WhatsApp: 'hover:text-green-400',
}

const fallbackSocialLinks = [
  { platform: 'GitHub', url: siteConfig.links.github },
  { platform: 'LinkedIn', url: siteConfig.links.linkedin },
  { platform: 'YouTube', url: siteConfig.links.youtube },
  { platform: 'Instagram', url: siteConfig.links.instagram },
]

export default function Footer() {
  const [profile, setProfile] = useState({
    email: fallbackEmail,
    phone: fallbackPhone,
    country: 'Pakistan',
  })
  const [socialLinks, setSocialLinks] = useState(fallbackSocialLinks)
  const [logoUrl, setLogoUrl] = useState('')
  const [brandTitle, setBrandTitle] = useState('HamzaCodeFlix')

  useEffect(() => {
    if (isDemoMode || !supabase) return
    let isMounted = true

    const fetchProfile = async () => {
      const { data, error } = await supabase.from('profiles').select('email, phone, country').limit(1)
      if (!error && data && data.length > 0 && isMounted) {
        setProfile((prev) => ({ ...prev, ...data[0] }))
      }
    }

    const fetchSocialLinks = async () => {
      const { data, error } = await supabase.from('social_links').select('*')
      if (!error && data && data.length > 0 && isMounted) {
        setSocialLinks(data)
      }
    }

    const fetchLogo = async () => {
      const { data, error } = await supabase.from('site_settings').select('logo_url, site_title').order('created_at', { ascending: false }).limit(1)
      if (!error && data && data.length > 0 && isMounted) {
        setLogoUrl(data[0].logo_url || '/favicon.png')
        setBrandTitle(data[0].site_title || 'HamzaCodeFlix')
      } else if (isMounted) {
        setLogoUrl('/favicon.png')
      }
    }

    fetchProfile()
    fetchSocialLinks()
    fetchLogo()

    return () => {
      isMounted = false
    }
  }, [])

  const displaySocialLinks = (socialLinks.length ? socialLinks : fallbackSocialLinks).filter(
    (link) => platformIcons[link.platform]
  )

  const displayEmail = profile.email || fallbackEmail
  const displayPhone = profile.phone || fallbackPhone
  const displayCountry = profile.country || 'Pakistan'
  const displayBrand = (brandTitle || 'HamzaCodeFlix').split('|')[0].trim()

  return (
    <footer className="bg-dark-card border-t border-dark-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center overflow-hidden">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-sm font-semibold text-white">H</span>
                )}
              </div>
              <h3 className="font-display font-bold text-xl gradient-text">{displayBrand}</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building intelligent AI systems, modern web applications, and scalable automation solutions.
            </p>
            <div className="flex gap-3">
              {displaySocialLinks.map((link) => {
                const Icon = platformIcons[link.platform]
                const color = platformColors[link.platform] || 'hover:text-primary-400'
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary-500/20 transition-all ${color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${displayEmail}`} className="flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  <Mail className="w-4 h-4" />
                  {displayEmail}
                </a>
              </li>
              <li>
                <a href={`tel:${displayPhone}`} className="flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  <Phone className="w-4 h-4" />
                  {displayPhone}
                </a>
              </li>
              <li className="text-gray-400 text-sm">
                {displayCountry}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Muhammad Hamza. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
       
          </p>
        </div>
      </div>
    </footer>
  )
}
