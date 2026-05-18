import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, X, Send, Loader2, CheckCircle } from 'lucide-react'
import { supabase, isDemoMode } from '../lib/supabase'
import { checkRateLimit, recordAttempt, formatCooldown, RATE_LIMITS } from '../lib/rateLimit'

export default function ReviewForm({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', role: '', email: '', content: '', rating: 5 })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [hoveredStar, setHoveredStar] = useState(0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (isDemoMode || !supabase) {
      setError('Database not connected.')
      return
    }

    const { allowed, remainingMs } = checkRateLimit('review', RATE_LIMITS.REVIEW.maxAttempts, RATE_LIMITS.REVIEW.windowMs)
    if (!allowed) {
      setError(`Please wait ${formatCooldown(remainingMs)} before submitting another review.`)
      return
    }

    if (!form.name.trim() || !form.content.trim()) {
      setError('Name and review are required.')
      return
    }

    setLoading(true)
    try {
      const { error: dbError } = await supabase.from('reviews').insert([{
        name: form.name.trim(),
        role: form.role.trim() || null,
        email: form.email.trim() || null,
        content: form.content.trim(),
        rating: form.rating,
        status: 'pending',
      }])
      if (dbError) throw dbError

      recordAttempt('review', RATE_LIMITS.REVIEW.windowMs)
      setSuccess(true)
      setForm({ name: '', role: '', email: '', content: '', rating: 5 })
    } catch (err) {
      setError(err.message || 'Failed to submit review.')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setSuccess(false)
    setError('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-lg rounded-2xl p-6 sm:p-8 relative bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 dark:border-white/10 shadow-2xl
                     light-mode:bg-white light-mode:border-gray-200"
          style={{ background: 'var(--glass-bg, rgba(255,255,255,0.05))' }}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={handleClose} className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-white/5 dark:bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>

          {success ? (
            <div className="text-center py-8">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
              <p className="text-gray-400 dark:text-gray-400">Your review has been submitted and will appear once approved.</p>
              <button onClick={handleClose} className="btn-primary mt-6">Close</button>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-semibold mb-1">Leave a Review</h2>
              <p className="text-sm text-gray-400 dark:text-gray-400 mb-6">Share your experience working with me</p>

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Star Rating */}
                <div>
                  <label className="block text-sm font-medium mb-2">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHoveredStar(star)}
                        onMouseLeave={() => setHoveredStar(0)}
                        onClick={() => setForm({ ...form, rating: star })}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            star <= (hoveredStar || form.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 dark:bg-white/5 dark:border-white/10 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Role / Title</label>
                    <input
                      type="text"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      placeholder="e.g. CTO"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@email.com"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Your Review *</label>
                  <textarea
                    rows={4}
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    required
                    placeholder="Tell others about your experience..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {loading ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
