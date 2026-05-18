import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AdminLogin() {
  const { signIn, signOut, user, isAdmin, isDemoMode, adminEmailsConfigured } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // If admin is already logged in, redirect to admin panel
    if (isAdmin && user) {
      navigate('/admin')
      return
    }

    // If a non-admin user is logged in, sign them out
    if (user && !isAdmin) {
      const signOutNonAdmin = async () => {
        await signOut()
        setError('This account is not authorized to access the admin panel. Please log in with an authorized email.')
      }
      signOutNonAdmin()
    }
  }, [user, isAdmin, navigate, signOut])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error, isAdmin } = await signIn(form.email, form.password)
    if (error) {
      setError(error.message || 'Unable to sign in. Please try again.')
      setLoading(false)
      return
    }

    if (!isAdmin) {
      await signOut()
      setError('This account is not authorized to access the admin panel.')
      setLoading(false)
      return
    }

    navigate('/admin')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-dark-bg text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_rgba(16,185,129,0.16),_transparent_45%)]" />

      <div className="relative z-10 container-custom min-h-screen flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass w-full max-w-md p-8 sm:p-10"
        >
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Admin Access</p>
              <h1 className="text-2xl font-semibold mt-2">Sign in</h1>
              <p className="text-sm text-gray-400 mt-2">
                Use the email and password created in Supabase Authentication.
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-primary-400" />
            </div>
          </div>

          {isDemoMode && (
            <div className="mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-sm">
              Supabase is not connected. Add your credentials in the .env file to enable admin login.
            </div>
          )}

          {!isDemoMode && !adminEmailsConfigured && (
            <div className="mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-sm">
              Set VITE_ADMIN_EMAILS in your .env file to allow admin access.
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm text-gray-300" htmlFor="email">
                Email
              </label>
              <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 focus-within:border-primary-500/50">
                <Mail className="w-4 h-4 text-gray-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="hamzacodeflix@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent text-sm text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-300" htmlFor="password">
                Password
              </label>
              <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 focus-within:border-primary-500/50">
                <Lock className="w-4 h-4 text-gray-400" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent text-sm text-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm">
            <Link to="/" className="text-gray-400 hover:text-white inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to site
            </Link>
            <span className="text-gray-500">Supabase Auth</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
