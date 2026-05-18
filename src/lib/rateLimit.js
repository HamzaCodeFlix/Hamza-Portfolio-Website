/**
 * Client-side rate limiter using localStorage.
 * Tracks timestamps of attempts and blocks when max is exceeded within a window.
 */

const STORAGE_PREFIX = 'rl_'

/**
 * Check if an action is rate-limited.
 * @param {string} key - Unique key for the action (e.g., 'login', 'contact', 'review')
 * @param {number} maxAttempts - Maximum attempts allowed within the window
 * @param {number} windowMs - Time window in milliseconds
 * @returns {{ allowed: boolean, remainingMs: number, attemptsLeft: number }}
 */
export function checkRateLimit(key, maxAttempts, windowMs) {
  const storageKey = STORAGE_PREFIX + key
  const now = Date.now()

  let attempts = []
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      attempts = JSON.parse(stored)
    }
  } catch {
    attempts = []
  }

  // Filter out expired attempts
  attempts = attempts.filter((t) => now - t < windowMs)

  if (attempts.length >= maxAttempts) {
    const oldestInWindow = Math.min(...attempts)
    const remainingMs = windowMs - (now - oldestInWindow)
    return {
      allowed: false,
      remainingMs: Math.max(0, remainingMs),
      attemptsLeft: 0,
    }
  }

  return {
    allowed: true,
    remainingMs: 0,
    attemptsLeft: maxAttempts - attempts.length,
  }
}

/**
 * Record an attempt for rate limiting.
 * @param {string} key - Unique key for the action
 * @param {number} windowMs - Time window in milliseconds (to clean old entries)
 */
export function recordAttempt(key, windowMs) {
  const storageKey = STORAGE_PREFIX + key
  const now = Date.now()

  let attempts = []
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      attempts = JSON.parse(stored)
    }
  } catch {
    attempts = []
  }

  // Clean expired + add new
  attempts = attempts.filter((t) => now - t < windowMs)
  attempts.push(now)

  try {
    localStorage.setItem(storageKey, JSON.stringify(attempts))
  } catch {
    // localStorage full or unavailable — ignore
  }
}

/**
 * Format remaining milliseconds to human-readable string.
 * @param {number} ms - Milliseconds
 * @returns {string}
 */
export function formatCooldown(ms) {
  if (ms <= 0) return ''
  const seconds = Math.ceil(ms / 1000)
  if (seconds < 60) return `${seconds}s`
  const minutes = Math.ceil(seconds / 60)
  return `${minutes}m`
}

// Preset configurations
export const RATE_LIMITS = {
  LOGIN: { maxAttempts: 5, windowMs: 15 * 60 * 1000 },       // 5 per 15 min
  CONTACT: { maxAttempts: 3, windowMs: 10 * 60 * 1000 },     // 3 per 10 min
  REVIEW: { maxAttempts: 1, windowMs: 60 * 60 * 1000 },      // 1 per hour
}
