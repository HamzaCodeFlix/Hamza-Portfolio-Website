import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Home,
  User,
  Briefcase,
  FolderGit2,
  MessageSquare,
  Settings,
  LogOut,
  Star,
  Link2,
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  Upload,
  Eye,
  EyeOff,
  FileText,
  CheckCircle,
  AlertCircle,
  Loader2,
  Github,
  Globe,
  Phone,
  Mail,
  MessageCircle,
  Youtube,
  Instagram,
  Linkedin,
  Info,
  Image,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: Info },
  { id: 'projectsPage', label: 'Projects Page', icon: FolderGit2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'social', label: 'Social Links', icon: Link2 },
  { id: 'settings', label: 'Brand & SEO', icon: Settings },
]

const platformIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Instagram: Instagram,
  WhatsApp: MessageCircle,
  Email: Mail,
  Phone: Phone,
}

const defaultSiteSettings = {
  site_title: 'HamzaCodeFlix',
  brand_tagline: 'Innovate. Build. Scale.',
  meta_description: '',
  keywords: '',
  logo_url: '',
  favicon_url: '',
  theme: 'system',
}

const defaultHomeSettings = {
  hero_overline: 'Hello, I am',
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

const defaultProjectsSettings = {
  hero_overline: 'Portfolio',
  hero_title: 'My Projects',
  hero_description: 'A showcase of real-world applications in AI, machine learning, and full-stack development.',
}

const defaultReviewForm = {
  name: '',
  role: '',
  company: '',
  email: '',
  rating: 5,
  content: '',
  status: 'pending',
  is_featured: false,
}

function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: -50, x: '-50%' }}
      className={`fixed top-4 left-1/2 z-[60] px-4 sm:px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 max-w-[90vw] text-sm sm:text-base ${
        type === 'success'
          ? 'bg-green-500/20 border border-green-500/30 text-green-400'
          : type === 'error'
          ? 'bg-red-500/20 border border-red-500/30 text-red-400'
          : 'bg-primary-500/20 border border-primary-500/30 text-primary-400'
      }`}
    >
      {type === 'success' ? (
        <CheckCircle className="w-5 h-5 shrink-0" />
      ) : type === 'error' ? (
        <AlertCircle className="w-5 h-5 shrink-0" />
      ) : (
        <Loader2 className="w-5 h-5 animate-spin shrink-0" />
      )}
      <span className="truncate">{message}</span>
    </motion.div>
  )
}

function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass w-full max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-8 relative rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 pr-10">{title}</h2>
        {children}
      </motion.div>
    </div>
  )
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(false)

  const [stats, setStats] = useState({
    projects: 0,
    services: 0,
    messages: 0,
    reviews: 0,
    pendingReviews: 0,
  })

  const [profile, setProfile] = useState(null)
  const [profileForm, setProfileForm] = useState({})
  const [cvUploading, setCvUploading] = useState(false)
  const [profileImageUploading, setProfileImageUploading] = useState(false)

  const [siteSettings, setSiteSettings] = useState(defaultSiteSettings)
  const [settingsForm, setSettingsForm] = useState(defaultSiteSettings)
  const [settingsLoading, setSettingsLoading] = useState(true)
  const [logoUploading, setLogoUploading] = useState(false)
  const [faviconUploading, setFaviconUploading] = useState(false)

  const [homeSettings, setHomeSettings] = useState(defaultHomeSettings)
  const [homeForm, setHomeForm] = useState(defaultHomeSettings)
  const [homeLoading, setHomeLoading] = useState(true)
  const [homeImageUploading, setHomeImageUploading] = useState(false)
  const [homeTitles, setHomeTitles] = useState([])
  const [newHomeTitle, setNewHomeTitle] = useState('')
  const [homeStats, setHomeStats] = useState([])
  const [newHomeStat, setNewHomeStat] = useState({ label: '', value: 0, suffix: '', order_index: 0 })

  const [aboutSettings, setAboutSettings] = useState(defaultAboutSettings)
  const [aboutForm, setAboutForm] = useState(defaultAboutSettings)
  const [aboutLoading, setAboutLoading] = useState(true)
  const [aboutImageUploading, setAboutImageUploading] = useState(false)

  const [projectsPageSettings, setProjectsPageSettings] = useState(defaultProjectsSettings)
  const [projectsPageForm, setProjectsPageForm] = useState(defaultProjectsSettings)
  const [projectsPageLoading, setProjectsPageLoading] = useState(true)

  const [projects, setProjects] = useState([])
  const [services, setServices] = useState([])
  const [messages, setMessages] = useState([])
  const [reviews, setReviews] = useState([])
  const [socialLinks, setSocialLinks] = useState([])
  const [messageFilter, setMessageFilter] = useState('all')
  const [reviewFilter, setReviewFilter] = useState('all')
  const [reviewModal, setReviewModal] = useState(false)
  const [editingReview, setEditingReview] = useState(null)
  const [reviewForm, setReviewForm] = useState(defaultReviewForm)

  const [projectModal, setProjectModal] = useState(false)
  const [serviceModal, setServiceModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    category: 'Full Stack',
    technologies: '',
    github_url: '',
    live_url: '',
    featured: false,
  })
  const [serviceForm, setServiceForm] = useState({ title: '', description: '', icon: 'Code2', order_index: 0, is_featured: false })

  useEffect(() => {
    if (profile) setProfileForm(profile)
  }, [profile])

  useEffect(() => {
    if (siteSettings) setSettingsForm(siteSettings)
  }, [siteSettings])

  useEffect(() => {
    if (homeSettings) setHomeForm(homeSettings)
  }, [homeSettings])

  useEffect(() => {
    if (aboutSettings) setAboutForm(aboutSettings)
  }, [aboutSettings])

  useEffect(() => {
    if (projectsPageSettings) setProjectsPageForm(projectsPageSettings)
  }, [projectsPageSettings])

  const showToast = (message, type = 'info') => setToast({ message, type })

  const fetchStats = useCallback(async () => {
    try {
      const [projectsRes, servicesRes, messagesRes, reviewsRes, pendingReviewsRes] = await Promise.all([
        supabase.from('projects').select('id', { count: 'exact', head: true }),
        supabase.from('services').select('id', { count: 'exact', head: true }),
        supabase.from('contact_messages').select('id', { count: 'exact', head: true }),
        supabase.from('reviews').select('id', { count: 'exact', head: true }),
        supabase.from('reviews').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      ])

      setStats({
        projects: projectsRes.count || 0,
        services: servicesRes.count || 0,
        messages: messagesRes.count || 0,
        reviews: reviewsRes.count || 0,
        pendingReviews: pendingReviewsRes.count || 0,
      })
    } catch (error) {
      console.error('Fetch stats error:', error)
    }
  }, [])

  const fetchProfile = useCallback(async () => {
    const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(1)
    if (error) {
      console.error('Profile fetch error:', error)
      return
    }
    if (data && data.length > 0) setProfile(data[0])
  }, [])

  const fetchSiteSettings = useCallback(async () => {
    setSettingsLoading(true)
    try {
      const { data, error } = await supabase.from('site_settings').select('*').order('created_at', { ascending: false }).limit(1)
      if (error) throw error

      if (data && data.length > 0) {
        setSiteSettings(data[0])
        return
      }

      const { data: inserted, error: insertErr } = await supabase.from('site_settings').insert(defaultSiteSettings).select()
      if (insertErr) throw insertErr
      if (inserted && inserted.length > 0) setSiteSettings(inserted[0])
    } catch (error) {
      console.error('Settings fetch error:', error)
      setSiteSettings(defaultSiteSettings)
    } finally {
      setSettingsLoading(false)
    }
  }, [])

  const fetchHomeSettings = useCallback(async () => {
    setHomeLoading(true)
    try {
      const { data, error } = await supabase.from('home_settings').select('*').order('created_at', { ascending: false }).limit(1)
      if (error) throw error

      if (data && data.length > 0) {
        setHomeSettings(data[0])
        return
      }

      const { data: inserted, error: insertErr } = await supabase.from('home_settings').insert(defaultHomeSettings).select()
      if (insertErr) throw insertErr
      if (inserted && inserted.length > 0) setHomeSettings(inserted[0])
    } catch (error) {
      console.error('Home settings fetch error:', error)
      setHomeSettings(defaultHomeSettings)
    } finally {
      setHomeLoading(false)
    }
  }, [])

  const fetchHomeTitles = useCallback(async () => {
    const { data } = await supabase.from('home_typewriter_titles').select('*').order('order_index')
    if (data) setHomeTitles(data)
  }, [])

  const fetchHomeStats = useCallback(async () => {
    const { data } = await supabase.from('home_stats').select('*').order('order_index')
    if (data) setHomeStats(data)
  }, [])

  const fetchAboutSettings = useCallback(async () => {
    setAboutLoading(true)
    try {
      const { data, error } = await supabase.from('about_settings').select('*').order('created_at', { ascending: false }).limit(1)
      if (error) throw error

      if (data && data.length > 0) {
        setAboutSettings(data[0])
        return
      }

      const { data: inserted, error: insertErr } = await supabase.from('about_settings').insert(defaultAboutSettings).select()
      if (insertErr) throw insertErr
      if (inserted && inserted.length > 0) setAboutSettings(inserted[0])
    } catch (error) {
      console.error('About settings fetch error:', error)
      setAboutSettings(defaultAboutSettings)
    } finally {
      setAboutLoading(false)
    }
  }, [])

  const fetchProjectsPageSettings = useCallback(async () => {
    setProjectsPageLoading(true)
    try {
      const { data, error } = await supabase.from('projects_settings').select('*').order('created_at', { ascending: false }).limit(1)
      if (error) throw error

      if (data && data.length > 0) {
        setProjectsPageSettings(data[0])
        return
      }

      const { data: inserted, error: insertErr } = await supabase.from('projects_settings').insert(defaultProjectsSettings).select()
      if (insertErr) throw insertErr
      if (inserted && inserted.length > 0) setProjectsPageSettings(inserted[0])
    } catch (error) {
      console.error('Projects settings fetch error:', error)
      setProjectsPageSettings(defaultProjectsSettings)
    } finally {
      setProjectsPageLoading(false)
    }
  }, [])

  const fetchProjects = useCallback(async () => {
    const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false })
    if (data) setProjects(data)
  }, [])

  const fetchServices = useCallback(async () => {
    const { data } = await supabase.from('services').select('*').order('order_index')
    if (data) setServices(data)
  }, [])

  const fetchMessages = useCallback(async () => {
    const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
    if (data) setMessages(data)
  }, [])

  const fetchReviews = useCallback(async () => {
    const { data } = await supabase.from('reviews').select('*').order('created_at', { ascending: false })
    if (data) setReviews(data)
  }, [])

  const fetchSocialLinks = useCallback(async () => {
    const { data } = await supabase.from('social_links').select('*')
    if (data) setSocialLinks(data)
  }, [])

  useEffect(() => {
    fetchStats()
    fetchProfile()
    fetchSiteSettings()
    fetchHomeSettings()
    fetchHomeTitles()
    fetchHomeStats()
    fetchAboutSettings()
    fetchProjectsPageSettings()
    fetchProjects()
    fetchServices()
    fetchMessages()
    fetchReviews()
    fetchSocialLinks()
  }, [
    fetchStats,
    fetchProfile,
    fetchSiteSettings,
    fetchHomeSettings,
    fetchHomeTitles,
    fetchHomeStats,
    fetchAboutSettings,
    fetchProjectsPageSettings,
    fetchProjects,
    fetchServices,
    fetchMessages,
    fetchReviews,
    fetchSocialLinks,
  ])

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const uploadFile = async (file, bucket, path) => {
    const { data, error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true })
    if (error) throw error
    const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(data.path)
    return publicData.publicUrl
  }

  const handleCvUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setCvUploading(true)
    try {
      const path = `cv-${Date.now()}-${file.name}`
      const url = await uploadFile(file, 'cvs', path)
      setProfileForm((prev) => ({ ...prev, cv_url: url, cv_updated_at: new Date().toISOString() }))
      showToast('CV uploaded! Click Save to apply.', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setCvUploading(false)
    }
  }

  const handleProfileImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setProfileImageUploading(true)
    try {
      const path = `profile-${Date.now()}-${file.name}`
      const url = await uploadFile(file, 'avatars', path)
      setProfileForm((prev) => ({ ...prev, profile_image_url: url }))
      showToast('Profile photo uploaded! Click Save Profile to apply.', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setProfileImageUploading(false)
    }
  }

  const handleHomeImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setHomeImageUploading(true)
    try {
      const path = `home-${Date.now()}-${file.name}`
      const url = await uploadFile(file, 'avatars', path)
      setHomeForm((prev) => ({ ...prev, hero_image_url: url }))
      showToast('Home image uploaded! Click Save to apply.', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setHomeImageUploading(false)
    }
  }

  const handleAboutImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAboutImageUploading(true)
    try {
      const path = `about-${Date.now()}-${file.name}`
      const url = await uploadFile(file, 'avatars', path)
      setAboutForm((prev) => ({ ...prev, about_image_url: url }))
      showToast('About image uploaded! Click Save to apply.', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setAboutImageUploading(false)
    }
  }

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLogoUploading(true)
    try {
      const path = `logo-${Date.now()}-${file.name}`
      const url = await uploadFile(file, 'brandlogo', path)
      setSettingsForm((prev) => ({ ...prev, logo_url: url }))
      showToast('Logo uploaded! Click Save Settings to apply.', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLogoUploading(false)
    }
  }

  const handleFaviconUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFaviconUploading(true)
    try {
      const path = `favicon-${Date.now()}-${file.name}`
      const url = await uploadFile(file, 'brandlogo', path)
      setSettingsForm((prev) => ({ ...prev, favicon_url: url }))
      showToast('Favicon uploaded! Click Save Settings to apply.', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setFaviconUploading(false)
    }
  }

  const saveProfile = async () => {
    setLoading(true)
    try {
      const payload = { ...profileForm, updated_at: new Date().toISOString() }
      if (profile?.id) {
        const { error } = await supabase.from('profiles').update(payload).eq('id', profile.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('profiles').insert([payload])
        if (error) throw error
      }
      showToast('Profile updated successfully!', 'success')
      fetchProfile()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const saveSiteSettings = async () => {
    setLoading(true)
    try {
      const payload = { ...settingsForm, updated_at: new Date().toISOString() }
      if (siteSettings?.id) {
        const { error } = await supabase.from('site_settings').update(payload).eq('id', siteSettings.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('site_settings').insert([payload])
        if (error) throw error
      }
      showToast('Settings updated!', 'success')
      fetchSiteSettings()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const saveHomeSettings = async () => {
    setLoading(true)
    try {
      const payload = { ...homeForm, updated_at: new Date().toISOString() }
      if (homeSettings?.id) {
        const { error } = await supabase.from('home_settings').update(payload).eq('id', homeSettings.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('home_settings').insert([payload])
        if (error) throw error
      }
      showToast('Home settings updated!', 'success')
      fetchHomeSettings()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const saveAboutSettings = async () => {
    setLoading(true)
    try {
      const payload = { ...aboutForm, updated_at: new Date().toISOString() }
      if (aboutSettings?.id) {
        const { error } = await supabase.from('about_settings').update(payload).eq('id', aboutSettings.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('about_settings').insert([payload])
        if (error) throw error
      }
      showToast('About settings updated!', 'success')
      fetchAboutSettings()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const saveProjectsPageSettings = async () => {
    setLoading(true)
    try {
      const payload = { ...projectsPageForm, updated_at: new Date().toISOString() }
      if (projectsPageSettings?.id) {
        const { error } = await supabase.from('projects_settings').update(payload).eq('id', projectsPageSettings.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('projects_settings').insert([payload])
        if (error) throw error
      }
      showToast('Projects page updated!', 'success')
      fetchProjectsPageSettings()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const addHomeTitle = async () => {
    if (!newHomeTitle.trim()) return
    const payload = { title: newHomeTitle.trim(), order_index: homeTitles.length + 1 }
    const { error } = await supabase.from('home_typewriter_titles').insert([payload])
    if (error) return showToast(error.message, 'error')
    setNewHomeTitle('')
    fetchHomeTitles()
  }

  const updateHomeTitle = async (id, updates) => {
    const { error } = await supabase.from('home_typewriter_titles').update(updates).eq('id', id)
    if (error) return showToast(error.message, 'error')
    fetchHomeTitles()
  }

  const deleteHomeTitle = async (id) => {
    const { error } = await supabase.from('home_typewriter_titles').delete().eq('id', id)
    if (error) return showToast(error.message, 'error')
    fetchHomeTitles()
  }

  const addHomeStat = async () => {
    if (!newHomeStat.label.trim()) return
    const payload = { ...newHomeStat, label: newHomeStat.label.trim() }
    const { error } = await supabase.from('home_stats').insert([payload])
    if (error) return showToast(error.message, 'error')
    setNewHomeStat({ label: '', value: 0, suffix: '', order_index: homeStats.length + 1 })
    fetchHomeStats()
  }

  const updateHomeStat = async (id, updates) => {
    const { error } = await supabase.from('home_stats').update(updates).eq('id', id)
    if (error) return showToast(error.message, 'error')
    fetchHomeStats()
  }

  const deleteHomeStat = async (id) => {
    const { error } = await supabase.from('home_stats').delete().eq('id', id)
    if (error) return showToast(error.message, 'error')
    fetchHomeStats()
  }

  const saveProject = async () => {
    setLoading(true)
    try {
      const data = {
        ...projectForm,
        technologies: projectForm.technologies.split(',').map((t) => t.trim()).filter(Boolean),
        updated_at: new Date().toISOString(),
      }
      if (editingItem) {
        const { error } = await supabase.from('projects').update(data).eq('id', editingItem.id)
        if (error) throw error
        showToast('Project updated!', 'success')
      } else {
        const { error } = await supabase.from('projects').insert([data])
        if (error) throw error
        showToast('Project created!', 'success')
      }
      setProjectModal(false)
      setEditingItem(null)
      setProjectForm({ title: '', description: '', category: 'Full Stack', technologies: '', github_url: '', live_url: '', featured: false })
      fetchProjects()
      fetchStats()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const deleteProject = async (id) => {
    if (!confirm('Delete this project?')) return
    setLoading(true)
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id)
      if (error) throw error
      showToast('Project deleted!', 'success')
      fetchProjects()
      fetchStats()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const saveService = async () => {
    setLoading(true)
    try {
      const data = { ...serviceForm, updated_at: new Date().toISOString() }
      if (editingItem) {
        const { error } = await supabase.from('services').update(data).eq('id', editingItem.id)
        if (error) throw error
        showToast('Service updated!', 'success')
      } else {
        const { error } = await supabase.from('services').insert([data])
        if (error) throw error
        showToast('Service created!', 'success')
      }
      setServiceModal(false)
      setEditingItem(null)
      setServiceForm({ title: '', description: '', icon: 'Code2', order_index: 0, is_featured: false })
      fetchServices()
      fetchStats()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const deleteService = async (id) => {
    if (!confirm('Delete this service?')) return
    setLoading(true)
    try {
      const { error } = await supabase.from('services').delete().eq('id', id)
      if (error) throw error
      showToast('Service deleted!', 'success')
      fetchServices()
      fetchStats()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const markMessageRead = async (id, isRead) => {
    try {
      const { error } = await supabase.from('contact_messages').update({ is_read: !isRead }).eq('id', id)
      if (error) throw error
      fetchMessages()
      fetchStats()
    } catch (error) {
      showToast(error.message, 'error')
    }
  }

  const deleteMessage = async (id) => {
    if (!confirm('Delete this message?')) return
    try {
      const { error } = await supabase.from('contact_messages').delete().eq('id', id)
      if (error) throw error
      showToast('Message deleted!', 'success')
      fetchMessages()
      fetchStats()
    } catch (error) {
      showToast(error.message, 'error')
    }
  }

  const updateSocialLink = async (id, url) => {
    try {
      const { error } = await supabase.from('social_links').update({ url }).eq('id', id)
      if (error) throw error
      fetchSocialLinks()
      showToast('Social link updated!', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    }
  }

  const updateReview = async (id, updates) => {
    try {
      const { error } = await supabase.from('reviews').update(updates).eq('id', id)
      if (error) throw error
      fetchReviews()
      fetchStats()
      showToast('Review updated!', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    }
  }

  const deleteReview = async (id) => {
    if (!confirm('Delete this review?')) return
    try {
      const { error } = await supabase.from('reviews').delete().eq('id', id)
      if (error) throw error
      fetchReviews()
      fetchStats()
      showToast('Review deleted!', 'success')
    } catch (error) {
      showToast(error.message, 'error')
    }
  }

  const openReviewEditor = (review) => {
    setEditingReview(review)
    setReviewForm({
      name: review?.name || '',
      role: review?.role || '',
      company: review?.company || '',
      email: review?.email || '',
      rating: review?.rating || 5,
      content: review?.content || '',
      status: review?.status || 'pending',
      is_featured: !!review?.is_featured,
    })
    setReviewModal(true)
  }

  const saveReviewEdits = async () => {
    if (!editingReview?.id) return
    const name = reviewForm.name.trim()
    const content = reviewForm.content.trim()
    if (!name || !content) {
      showToast('Name and review content are required.', 'error')
      return
    }

    const rating = Math.min(5, Math.max(1, Number(reviewForm.rating) || 1))
    const payload = {
      name,
      role: reviewForm.role.trim() || null,
      company: reviewForm.company.trim() || null,
      email: reviewForm.email.trim() || null,
      rating,
      content,
      status: reviewForm.status || 'pending',
      is_featured: !!reviewForm.is_featured,
    }

    setLoading(true)
    try {
      const { error } = await supabase.from('reviews').update(payload).eq('id', editingReview.id)
      if (error) throw error
      showToast('Review updated!', 'success')
      setReviewModal(false)
      setEditingReview(null)
      setReviewForm(defaultReviewForm)
      fetchReviews()
      fetchStats()
    } catch (error) {
      showToast(error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {[
          { label: 'Projects', value: stats.projects, icon: FolderGit2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Services', value: stats.services, icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-500/10' },
          { label: 'Messages', value: stats.messages, icon: MessageSquare, color: 'text-green-400', bg: 'bg-green-500/10' },
          { label: 'Reviews', value: stats.reviews, icon: Star, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Pending', value: stats.pendingReviews, icon: EyeOff, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
        ].map((stat) => (
          <div key={stat.label} className="glass p-4 sm:p-6 hover:bg-white/10 transition-all rounded-xl">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-gray-400 text-xs sm:text-sm truncate">{stat.label}</p>
                <p className="text-xl sm:text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${stat.bg} flex items-center justify-center shrink-0`}>
                <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderHome = () => {
    if (homeLoading) return <div className="glass p-8 text-center text-gray-400 rounded-xl">Loading home settings...</div>

    return (
      <div className="space-y-6">
        <div className="glass p-4 sm:p-8 rounded-xl space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold">Hero</h2>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Overline</label>
                <input
                  type="text"
                  value={homeForm.hero_overline || ''}
                  onChange={(e) => setHomeForm({ ...homeForm, hero_overline: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Headline</label>
                <input
                  type="text"
                  value={homeForm.hero_headline || ''}
                  onChange={(e) => setHomeForm({ ...homeForm, hero_headline: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Highlight Word</label>
                <input
                  type="text"
                  value={homeForm.hero_highlight || ''}
                  onChange={(e) => setHomeForm({ ...homeForm, hero_highlight: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subheadline</label>
                <input
                  type="text"
                  value={homeForm.hero_subheadline || ''}
                  onChange={(e) => setHomeForm({ ...homeForm, hero_subheadline: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  rows={4}
                  value={homeForm.hero_description || ''}
                  onChange={(e) => setHomeForm({ ...homeForm, hero_description: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium">Homepage Hero Photo (Optional)</label>
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
                {homeForm.hero_image_url ? (
                  <img src={homeForm.hero_image_url} alt="Home" className="w-full h-full object-cover object-top" />
                ) : (
                  <Image className="w-8 h-8 text-gray-500" />
                )}
              </div>
              <label className="btn-secondary text-sm flex items-center gap-2 cursor-pointer justify-center">
                <Upload className="w-4 h-4" />
                {homeImageUploading ? 'Uploading...' : 'Upload Home Photo'}
                <input type="file" accept="image/*" className="hidden" onChange={handleHomeImageUpload} />
              </label>
              <p className="text-xs text-gray-400">If empty, the Profile Photo will be used.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Primary CTA Label</label>
              <input
                type="text"
                value={homeForm.cta_primary_label || ''}
                onChange={(e) => setHomeForm({ ...homeForm, cta_primary_label: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Primary CTA Link</label>
              <input
                type="text"
                value={homeForm.cta_primary_link || ''}
                onChange={(e) => setHomeForm({ ...homeForm, cta_primary_link: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Secondary CTA Label</label>
              <input
                type="text"
                value={homeForm.cta_secondary_label || ''}
                onChange={(e) => setHomeForm({ ...homeForm, cta_secondary_label: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Secondary CTA Link</label>
              <input
                type="text"
                value={homeForm.cta_secondary_link || ''}
                onChange={(e) => setHomeForm({ ...homeForm, cta_secondary_link: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Show Stats', key: 'show_stats' },
              { label: 'Show Services', key: 'show_services' },
              { label: 'Show Projects', key: 'show_projects' },
              { label: 'Show Reviews', key: 'show_reviews' },
            ].map((toggle) => (
              <label key={toggle.key} className="flex items-center gap-2 text-sm text-gray-300">
                <input
                  type="checkbox"
                  checked={!!homeForm[toggle.key]}
                  onChange={(e) => setHomeForm({ ...homeForm, [toggle.key]: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary-500"
                />
                {toggle.label}
              </label>
            ))}
          </div>

          <div className="flex justify-end">
            <button onClick={saveHomeSettings} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Home
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass p-4 sm:p-8 rounded-xl space-y-4">
            <h3 className="text-lg font-semibold">Typewriter Titles</h3>
            <div className="space-y-3">
              {homeTitles.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateHomeTitle(item.id, { title: e.target.value })}
                    className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
                  />
                  <input
                    type="number"
                    value={item.order_index}
                    onChange={(e) => updateHomeTitle(item.id, { order_index: parseInt(e.target.value, 10) || 0 })}
                    className="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
                  />
                  <button onClick={() => deleteHomeTitle(item.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newHomeTitle}
                onChange={(e) => setNewHomeTitle(e.target.value)}
                placeholder="Add new title"
                className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <button onClick={addHomeTitle} className="btn-secondary text-sm flex items-center gap-2 justify-center">
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>

          <div className="glass p-4 sm:p-8 rounded-xl space-y-4">
            <h3 className="text-lg font-semibold">Stats</h3>
            <div className="space-y-3">
              {homeStats.map((stat) => (
                <div key={stat.id} className="grid grid-cols-1 sm:grid-cols-[1fr_120px_90px_auto] gap-2 items-center">
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => updateHomeStat(stat.id, { label: e.target.value })}
                    className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
                  />
                  <input
                    type="number"
                    value={stat.value}
                    onChange={(e) => updateHomeStat(stat.id, { value: parseInt(e.target.value, 10) || 0 })}
                    className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
                  />
                  <input
                    type="text"
                    value={stat.suffix || ''}
                    onChange={(e) => updateHomeStat(stat.id, { suffix: e.target.value })}
                    className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
                  />
                  <button onClick={() => deleteHomeStat(stat.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_120px_90px_auto] gap-2 items-center">
              <input
                type="text"
                value={newHomeStat.label}
                onChange={(e) => setNewHomeStat({ ...newHomeStat, label: e.target.value })}
                placeholder="Label"
                className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <input
                type="number"
                value={newHomeStat.value}
                onChange={(e) => setNewHomeStat({ ...newHomeStat, value: parseInt(e.target.value, 10) || 0 })}
                placeholder="0"
                className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <input
                type="text"
                value={newHomeStat.suffix}
                onChange={(e) => setNewHomeStat({ ...newHomeStat, suffix: e.target.value })}
                placeholder="+"
                className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
              />
              <button onClick={addHomeStat} className="btn-secondary text-sm flex items-center gap-2 justify-center">
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderAbout = () => {
    if (aboutLoading) return <div className="glass p-8 text-center text-gray-400 rounded-xl">Loading about settings...</div>

    return (
      <div className="glass p-4 sm:p-8 rounded-xl space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold">About Page</h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Hero Overline</label>
              <input
                type="text"
                value={aboutForm.hero_overline || ''}
                onChange={(e) => setAboutForm({ ...aboutForm, hero_overline: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hero Title</label>
              <input
                type="text"
                value={aboutForm.hero_title || ''}
                onChange={(e) => setAboutForm({ ...aboutForm, hero_title: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hero Description</label>
              <textarea
                rows={2}
                value={aboutForm.hero_description || ''}
                onChange={(e) => setAboutForm({ ...aboutForm, hero_description: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">About Heading</label>
              <input
                type="text"
                value={aboutForm.about_heading || ''}
                onChange={(e) => setAboutForm({ ...aboutForm, about_heading: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Paragraph 1</label>
              <textarea
                rows={3}
                value={aboutForm.about_paragraph_1 || ''}
                onChange={(e) => setAboutForm({ ...aboutForm, about_paragraph_1: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Paragraph 2</label>
              <textarea
                rows={3}
                value={aboutForm.about_paragraph_2 || ''}
                onChange={(e) => setAboutForm({ ...aboutForm, about_paragraph_2: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Paragraph 3</label>
              <textarea
                rows={3}
                value={aboutForm.about_paragraph_3 || ''}
                onChange={(e) => setAboutForm({ ...aboutForm, about_paragraph_3: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium">About Photo</label>
            <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
              {aboutForm.about_image_url ? (
                <img src={aboutForm.about_image_url} alt="About" className="w-full h-full object-cover object-top" />
              ) : (
                <Image className="w-8 h-8 text-gray-500" />
              )}
            </div>
            <label className="btn-secondary text-sm flex items-center gap-2 cursor-pointer justify-center">
              <Upload className="w-4 h-4" />
              {aboutImageUploading ? 'Uploading...' : 'Upload About Photo'}
              <input type="file" accept="image/*" className="hidden" onChange={handleAboutImageUpload} />
            </label>
            <p className="text-xs text-gray-400">Shown on the About page portrait image.</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button onClick={saveAboutSettings} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save About
          </button>
        </div>
      </div>
    )
  }

  const renderProjectsPage = () => {
    if (projectsPageLoading) return <div className="glass p-8 text-center text-gray-400 rounded-xl">Loading projects page...</div>

    return (
      <div className="glass p-4 sm:p-8 rounded-xl space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold">Projects Page</h2>
        <div>
          <label className="block text-sm font-medium mb-2">Hero Overline</label>
          <input
            type="text"
            value={projectsPageForm.hero_overline || ''}
            onChange={(e) => setProjectsPageForm({ ...projectsPageForm, hero_overline: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Hero Title</label>
          <input
            type="text"
            value={projectsPageForm.hero_title || ''}
            onChange={(e) => setProjectsPageForm({ ...projectsPageForm, hero_title: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Hero Description</label>
          <textarea
            rows={3}
            value={projectsPageForm.hero_description || ''}
            onChange={(e) => setProjectsPageForm({ ...projectsPageForm, hero_description: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
          />
        </div>
        <div className="flex justify-end">
          <button onClick={saveProjectsPageSettings} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Projects Page
          </button>
        </div>
      </div>
    )
  }

  const renderProjects = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <h2 className="text-lg sm:text-xl font-semibold">Manage Projects</h2>
        <button
          onClick={() => {
            setEditingItem(null)
            setProjectForm({ title: '', description: '', category: 'Full Stack', technologies: '', github_url: '', live_url: '', featured: false })
            setProjectModal(true)
          }}
          className="btn-primary text-sm flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {projects.map((project) => (
          <div key={project.id} className="glass p-4 sm:p-6 hover:bg-white/10 transition-all group rounded-xl">
            <div className="flex items-start justify-between mb-3 gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm sm:text-base truncate">{project.title}</h3>
                <span className="text-xs text-accent">{project.category}</span>
              </div>
              {project.featured && <span className="px-2 py-0.5 text-xs bg-yellow-500/10 text-yellow-400 rounded shrink-0">Featured</span>}
            </div>
            <p className="text-sm text-gray-400 mb-3 line-clamp-2">{project.description}</p>
            <div className="flex flex-wrap gap-1 mb-4">
              {(project.technologies || []).slice(0, 3).map((tag) => (
                <span key={tag} className="px-2 py-0.5 text-xs bg-primary-500/10 text-primary-400 rounded">{tag}</span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1 sm:gap-2">
              <button
                onClick={() => {
                  setEditingItem(project)
                  setProjectForm({ ...project, technologies: (project.technologies || []).join(', ') })
                  setProjectModal(true)
                }}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <Edit3 className="w-4 h-4 text-gray-400" />
              </button>
              <button onClick={() => deleteProject(project.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                  <Github className="w-4 h-4 text-gray-400" />
                </a>
              )}
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                  <Globe className="w-4 h-4 text-gray-400" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="glass p-8 sm:p-12 text-center rounded-xl">
          <FolderGit2 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No projects yet. Add your first project!</p>
        </div>
      )}

      <Modal isOpen={projectModal} onClose={() => setProjectModal(false)} title={editingItem ? 'Edit Project' : 'Add Project'}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              placeholder="Project name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={projectForm.category}
              onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            >
              {['AI/ML', 'RAG/LLM', 'Full Stack', 'Backend', 'Data Science'].map((category) => (
                <option key={category} value={category} className="bg-dark-card">
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              rows={3}
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
              placeholder="Describe your project..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Technologies (comma separated)</label>
            <input
              type="text"
              value={projectForm.technologies}
              onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              placeholder="React, FastAPI, Python"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">GitHub URL</label>
              <input
                type="url"
                value={projectForm.github_url}
                onChange={(e) => setProjectForm({ ...projectForm, github_url: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                placeholder="https://github.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Live Demo URL</label>
              <input
                type="url"
                value={projectForm.live_url}
                onChange={(e) => setProjectForm({ ...projectForm, live_url: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                placeholder="https://..."
              />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={projectForm.featured}
              onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
              className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary-500"
            />
            <span className="text-sm">Featured on homepage</span>
          </label>
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
            <button onClick={() => setProjectModal(false)} className="btn-secondary w-full sm:w-auto justify-center">
              Cancel
            </button>
            <button onClick={saveProject} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50 w-full sm:w-auto justify-center">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {editingItem ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )

  const renderServices = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <h2 className="text-lg sm:text-xl font-semibold">Manage Services</h2>
        <button
          onClick={() => {
            setEditingItem(null)
            setServiceForm({ title: '', description: '', icon: 'Code2', order_index: services.length, is_featured: false })
            setServiceModal(true)
          }}
          className="btn-primary text-sm flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      <div className="space-y-3">
        {services.map((service, index) => (
          <div key={service.id} className="glass p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 hover:bg-white/10 transition-all rounded-xl">
            <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0 w-full">
              <span className="text-sm text-gray-500 w-8 shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <div className="min-w-0">
                <h3 className="font-medium text-sm sm:text-base">{service.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-1">{service.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {service.is_featured && <span className="text-xs text-accent">Featured</span>}
              <button
                onClick={() => {
                  setEditingItem(service)
                  setServiceForm(service)
                  setServiceModal(true)
                }}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <Edit3 className="w-4 h-4 text-gray-400" />
              </button>
              <button onClick={() => deleteService(service.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {services.length === 0 && (
        <div className="glass p-8 sm:p-12 text-center rounded-xl">
          <Briefcase className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No services yet. Add your first service!</p>
        </div>
      )}

      <Modal isOpen={serviceModal} onClose={() => setServiceModal(false)} title={editingItem ? 'Edit Service' : 'Add Service'}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              value={serviceForm.title}
              onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              placeholder="Service name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              rows={3}
              value={serviceForm.description}
              onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
              placeholder="Describe this service..."
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Icon Name</label>
              <input
                type="text"
                value={serviceForm.icon}
                onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                placeholder="Code2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Order</label>
              <input
                type="number"
                value={serviceForm.order_index}
                onChange={(e) => setServiceForm({ ...serviceForm, order_index: parseInt(e.target.value, 10) || 0 })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={!!serviceForm.is_featured}
              onChange={(e) => setServiceForm({ ...serviceForm, is_featured: e.target.checked })}
              className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary-500"
            />
            <span className="text-sm">Featured on homepage</span>
          </label>
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
            <button onClick={() => setServiceModal(false)} className="btn-secondary w-full sm:w-auto justify-center">
              Cancel
            </button>
            <button onClick={saveService} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50 w-full sm:w-auto justify-center">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {editingItem ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )

  const renderReviews = () => {
    const filteredReviews = reviews.filter((review) => {
      if (reviewFilter === 'approved') return review.status === 'approved'
      if (reviewFilter === 'pending') return review.status === 'pending'
      if (reviewFilter === 'rejected') return review.status === 'rejected'
      return true
    })

    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <h2 className="text-lg sm:text-xl font-semibold">Reviews ({reviews.length})</h2>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {['all', 'pending', 'approved', 'rejected'].map((filter) => (
              <button
                key={filter}
                onClick={() => setReviewFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all flex-1 sm:flex-none ${
                  reviewFilter === filter ? 'bg-primary-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReviews.map((review) => (
            <div key={review.id} className="glass p-4 sm:p-6 rounded-xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">{review.name}</h3>
                  <p className="text-xs text-gray-400">{[review.role, review.company].filter(Boolean).join(' · ')}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  review.status === 'approved'
                    ? 'bg-green-500/10 text-green-400'
                    : review.status === 'rejected'
                    ? 'bg-red-500/10 text-red-400'
                    : 'bg-yellow-500/10 text-yellow-400'
                }`}>
                  {review.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-gray-300">{review.content}</p>
              <div className="mt-3 text-xs text-gray-400">Rating: {review.rating}/5</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => openReviewEditor(review)} className="btn-secondary text-xs flex items-center gap-1">
                  <Edit3 className="w-3.5 h-3.5" /> Edit
                </button>
                {review.status !== 'approved' && (
                  <button onClick={() => updateReview(review.id, { status: 'approved' })} className="btn-secondary text-xs">
                    Approve
                  </button>
                )}
                {review.status !== 'rejected' && (
                  <button onClick={() => updateReview(review.id, { status: 'rejected' })} className="btn-secondary text-xs">
                    Reject
                  </button>
                )}
                <button onClick={() => updateReview(review.id, { is_featured: !review.is_featured })} className="btn-secondary text-xs">
                  {review.is_featured ? 'Unfeature' : 'Feature'}
                </button>
                <button onClick={() => deleteReview(review.id)} className="btn-secondary text-xs text-red-300">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="glass p-8 sm:p-12 text-center rounded-xl">
            <Star className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No reviews found.</p>
          </div>
        )}

        <Modal isOpen={reviewModal} onClose={() => setReviewModal(false)} title="Edit Review">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name *</label>
                <input
                  type="text"
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                  placeholder="Reviewer name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={reviewForm.email}
                  onChange={(e) => setReviewForm({ ...reviewForm, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                  placeholder="name@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Role / Title</label>
                <input
                  type="text"
                  value={reviewForm.role}
                  onChange={(e) => setReviewForm({ ...reviewForm, role: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                  placeholder="CTO"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Company</label>
                <input
                  type="text"
                  value={reviewForm.company}
                  onChange={(e) => setReviewForm({ ...reviewForm, company: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                  placeholder="Company name"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Review *</label>
              <textarea
                rows={4}
                value={reviewForm.content}
                onChange={(e) => setReviewForm({ ...reviewForm, content: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
                placeholder="Write the review..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: parseInt(e.target.value, 10) || 1 })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  value={reviewForm.status}
                  onChange={(e) => setReviewForm({ ...reviewForm, status: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="flex items-center gap-2 mt-6 sm:mt-0">
                <input
                  type="checkbox"
                  checked={!!reviewForm.is_featured}
                  onChange={(e) => setReviewForm({ ...reviewForm, is_featured: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary-500"
                />
                <span className="text-sm">Featured</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
              <button onClick={() => setReviewModal(false)} className="btn-secondary w-full sm:w-auto justify-center">
                Cancel
              </button>
              <button onClick={saveReviewEdits} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50 w-full sm:w-auto justify-center">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>
          </div>
        </Modal>
      </div>
    )
  }

  const renderMessages = () => {
    const filteredMessages = messages.filter((msg) => {
      if (messageFilter === 'unread') return !msg.is_read
      if (messageFilter === 'read') return msg.is_read
      return true
    })

    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <h2 className="text-lg sm:text-xl font-semibold">Contact Messages ({messages.length})</h2>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {['all', 'unread', 'read'].map((filter) => (
              <button
                key={filter}
                onClick={() => setMessageFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all flex-1 sm:flex-none ${
                  messageFilter === filter ? 'bg-primary-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {filteredMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`glass p-4 sm:p-6 ${!msg.is_read ? 'border-l-2 border-primary-500' : ''} rounded-xl`}
            >
              <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center text-sm font-bold shrink-0">
                    {msg.name?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-sm sm:text-base">{msg.name}</h3>
                    <a href={`mailto:${msg.email}`} className="text-sm text-accent hover:underline break-all">{msg.email}</a>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleString()}</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => markMessageRead(msg.id, msg.is_read)}
                      className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                      title={msg.is_read ? 'Mark unread' : 'Mark read'}
                    >
                      {msg.is_read ? <Eye className="w-4 h-4 text-gray-400" /> : <EyeOff className="w-4 h-4 text-primary-400" />}
                    </button>
                    <button onClick={() => deleteMessage(msg.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-sm font-medium text-primary-400 mb-2">{msg.subject}</p>
              <p className="text-sm text-gray-300 whitespace-pre-wrap break-words">{msg.message}</p>
            </motion.div>
          ))}
        </div>

        {filteredMessages.length === 0 && (
          <div className="glass p-8 sm:p-12 text-center rounded-xl">
            <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No {messageFilter !== 'all' ? messageFilter : ''} messages</p>
          </div>
        )}
      </div>
    )
  }

  const renderProfile = () => {
    if (!profile) return <div className="glass p-8 text-center text-gray-400 rounded-xl">Loading profile...</div>

    return (
      <div className="glass p-4 sm:p-8 space-y-6 rounded-xl">
        <h2 className="text-lg sm:text-xl font-semibold">Profile</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={profileForm.full_name || ''}
              onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              type="text"
              value={profileForm.title || ''}
              onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={profileForm.email || ''}
              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <input
              type="tel"
              value={profileForm.phone || ''}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Country</label>
            <input
              type="text"
              value={profileForm.country || ''}
              onChange={(e) => setProfileForm({ ...profileForm, country: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Short Bio (Home)</label>
          <textarea
            rows={3}
            value={profileForm.bio_short || ''}
            onChange={(e) => setProfileForm({ ...profileForm, bio_short: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Long Bio (About)</label>
          <textarea
            rows={4}
            value={profileForm.bio_long || ''}
            onChange={(e) => setProfileForm({ ...profileForm, bio_long: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Profile Photo (Circle)</label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
              {profileForm.profile_image_url ? (
                <img src={profileForm.profile_image_url} alt="Profile" className="w-full h-full object-cover object-top" />
              ) : (
                <Image className="w-7 h-7 text-gray-500" />
              )}
            </div>
            <div className="space-y-2">
              <label className="btn-secondary text-sm flex items-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                {profileImageUploading ? 'Uploading...' : 'Upload Profile Photo'}
                <input type="file" accept="image/*" className="hidden" onChange={handleProfileImageUpload} />
              </label>
              <p className="text-xs text-gray-400">Used on the home hero (circle) and as a fallback image.</p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">CV Upload</label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            <label className="btn-secondary text-sm flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center">
              <Upload className="w-4 h-4" />
              {cvUploading ? 'Uploading...' : profileForm.cv_url ? 'Change CV' : 'Upload CV'}
              <input type="file" accept=".pdf" className="hidden" onChange={handleCvUpload} />
            </label>
            {profileForm.cv_url && (
              <a
                href={`${profileForm.cv_url}?download=1`}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:underline flex items-center gap-1 w-full sm:w-auto justify-center sm:justify-start"
              >
                <FileText className="w-4 h-4" /> View Current CV
              </a>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button onClick={saveProfile} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50 w-full sm:w-auto justify-center">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Profile
          </button>
        </div>
      </div>
    )
  }

  const renderSocial = () => (
    <div className="glass p-4 sm:p-8 space-y-4 sm:space-y-6 rounded-xl">
      <h2 className="text-lg sm:text-xl font-semibold">Social Links</h2>
      <div className="space-y-3 sm:space-y-4">
        {socialLinks.map((link) => {
          const IconComponent = platformIcons[link.platform] || Globe
          return (
            <div key={link.id} className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <IconComponent className="w-5 h-5 text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="block text-xs text-gray-400 mb-1">{link.platform}</label>
                <input
                  type="url"
                  defaultValue={link.url}
                  onBlur={(e) => updateSocialLink(link.id, e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500/50"
                  placeholder={`https://${link.platform.toLowerCase()}.com/...`}
                />
              </div>
            </div>
          )
        })}
      </div>

      {socialLinks.length === 0 && (
        <p className="text-gray-400 text-center py-4">No social links configured. Add them in the database.</p>
      )}
    </div>
  )

  const renderSettings = () => {
    if (settingsLoading) return <div className="glass p-8 text-center text-gray-400 rounded-xl">Loading settings...</div>

    return (
      <div className="glass p-4 sm:p-8 space-y-4 sm:space-y-6 rounded-xl">
        <h2 className="text-lg sm:text-xl font-semibold">Brand & SEO</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Brand Logo</label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                {settingsForm.logo_url ? (
                  <img src={settingsForm.logo_url} alt="Logo" className="w-full h-full object-contain p-2" />
                ) : (
                  <span className="text-sm text-gray-400">No logo</span>
                )}
              </div>
              <label className="btn-secondary text-sm flex items-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                {logoUploading ? 'Uploading...' : 'Upload Logo'}
                <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
              </label>
            </div>
            <p className="text-xs text-gray-400 mt-2">Used in the navbar and footer branding.</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Favicon</label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                {settingsForm.favicon_url ? (
                  <img src={settingsForm.favicon_url} alt="Favicon" className="w-full h-full object-contain p-2" />
                ) : (
                  <span className="text-sm text-gray-400">No favicon</span>
                )}
              </div>
              <label className="btn-secondary text-sm flex items-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                {faviconUploading ? 'Uploading...' : 'Upload Favicon'}
                <input type="file" accept="image/*" className="hidden" onChange={handleFaviconUpload} />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Site Title</label>
            <input
              type="text"
              value={settingsForm.site_title || ''}
              onChange={(e) => setSettingsForm({ ...settingsForm, site_title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Brand Tagline</label>
            <input
              type="text"
              value={settingsForm.brand_tagline || ''}
              onChange={(e) => setSettingsForm({ ...settingsForm, brand_tagline: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Meta Description</label>
            <textarea
              rows={3}
              value={settingsForm.meta_description || ''}
              onChange={(e) => setSettingsForm({ ...settingsForm, meta_description: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Keywords (comma separated)</label>
            <input
              type="text"
              value={settingsForm.keywords || ''}
              onChange={(e) => setSettingsForm({ ...settingsForm, keywords: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Theme</label>
            <select
              value={settingsForm.theme || 'system'}
              onChange={(e) => setSettingsForm({ ...settingsForm, theme: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
            >
              {['system', 'light', 'dark'].map((option) => (
                <option key={option} value={option} className="bg-dark-card">
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button onClick={saveSiteSettings} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50 w-full sm:w-auto justify-center">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Settings
          </button>
        </div>
      </div>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview()
      case 'home':
        return renderHome()
      case 'about':
        return renderAbout()
      case 'projectsPage':
        return renderProjectsPage()
      case 'projects':
        return renderProjects()
      case 'services':
        return renderServices()
      case 'reviews':
        return renderReviews()
      case 'messages':
        return renderMessages()
      case 'profile':
        return renderProfile()
      case 'social':
        return renderSocial()
      case 'settings':
        return renderSettings()
      default:
        return renderOverview()
    }
  }

  const logoUrl = settingsForm.logo_url || siteSettings?.logo_url

  return (
    <div className="min-h-screen pt-20 pb-8 px-4 sm:px-6">
      <AnimatePresence>{toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}</AnimatePresence>

      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          <div className="lg:w-72 shrink-0">
            <div className="glass p-3 sm:p-4 sticky top-24 rounded-xl">
              <div className="flex items-center gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center overflow-hidden shrink-0">
                  {logoUrl ? <img src={logoUrl} alt="Logo" className="h-6 w-auto" /> : <span className="text-sm font-semibold text-white">H</span>}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">{user?.email || 'Admin'}</p>
                  <p className="text-xs text-gray-400">Administrator</p>
                </div>
              </div>

              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 sm:px-4 py-3 rounded-lg text-sm transition-all ${
                      activeTab === tab.id ? 'bg-primary-500/10 text-primary-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <tab.icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                ))}
              </nav>

              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-3 sm:px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all mt-4"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span className="truncate">Sign Out</span>
              </button>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              {renderContent()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}