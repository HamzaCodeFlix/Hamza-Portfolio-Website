// src/pages/Contact.jsx

import { useEffect, useState } from 'react'
import { supabase, isDemoMode } from '../lib/supabase'
import { siteConfig } from '../lib/seo'

const fallbackEmail = siteConfig.links.email.replace('mailto:', '')
const fallbackPhone = siteConfig.links.phone.replace('tel:', '')

export default function Contact() {
  const [profile, setProfile] = useState({
    email: fallbackEmail,
    phone: fallbackPhone,
    country: 'Pakistan',
  })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const displayEmail = profile.email || fallbackEmail
  const displayCountry = profile.country || 'Worldwide'

  useEffect(() => {
    if (isDemoMode || !supabase) return
    let isMounted = true

    const fetchProfile = async () => {
      const { data, error } = await supabase.from('profiles').select('email, phone, country').limit(1)
      if (!error && data && data.length > 0 && isMounted) {
        setProfile((prev) => ({ ...prev, ...data[0] }))
      }
    }

    fetchProfile()
    return () => {
      isMounted = false
    }
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setSuccess('')
    setError('')

    // Check Supabase connection
    if (isDemoMode || !supabase) {
      setError(
        'Supabase is not connected. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
      )
      setLoading(false)
      return
    }

    try {
      // Insert into contact_messages table
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          is_read: false,
        },
      ])

      if (error) throw error

      // Success message
      setSuccess('Your message has been sent successfully!')

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (err) {
      console.error('Supabase insert error:', err)
      setError(err.message || 'Failed to send message.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen bg-slate-950 text-white py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_rgba(16,185,129,0.16),_transparent_45%)]" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-start">
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                Let's work together
              </span>
              <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
                Contact Me
              </h1>
              <p className="text-slate-300 text-lg max-w-xl">
                Tell me about your project, timeline, and goals. I reply within 24-48 hours with
                a clear next step.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email</p>
                <a href={`mailto:${displayEmail}`} className="mt-2 text-base inline-flex text-slate-100 hover:text-white transition-colors">
                  {displayEmail}
                </a>
                <p className="mt-1 text-sm text-slate-400">Best for detailed requests</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Location</p>
                <p className="mt-2 text-base">Remote · {displayCountry}</p>
                <p className="mt-1 text-sm text-slate-400">UTC+5 availability</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Focus</p>
                <p className="mt-2 text-base">Brand sites, web apps</p>
                <p className="mt-1 text-sm text-slate-400">Vite, React, Supabase</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Response</p>
                <p className="mt-2 text-base">24-48 hours</p>
                <p className="mt-1 text-sm text-slate-400">Mon to Sat</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900/70 to-slate-900/30 p-6">
              <p className="text-sm text-slate-300">
                Prefer a quick intro? Share your goals, budget range, and any references. I will
                prepare a tailored plan for your project.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-slate-700 px-4 py-1">Discovery call</span>
                <span className="rounded-full border border-slate-700 px-4 py-1">UI refresh</span>
                <span className="rounded-full border border-slate-700 px-4 py-1">Full build</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-blue-500/10">
            {success && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-300">
                {success}
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm text-slate-300" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500/60 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-300" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500/60 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-300" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="Project inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500/60 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-300" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your goals, timeline, and scope."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500/60 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
              <p className="text-xs text-slate-500">
                By submitting this form, you agree to be contacted about your request.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}