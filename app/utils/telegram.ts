/**
 * Utilities for formatting and opening Telegram links.
 */

/**
 * Formats a phone number, username, or URL into a valid Telegram deep link (https://t.me/...).
 * Handles:
 * - Full URLs: https://t.me/username
 * - Usernames: @username -> https://t.me/username
 * - Local Cambodian phone numbers: 012345678 -> https://t.me/+85512345678
 * - International numbers: +85512345678 -> https://t.me/+85512345678
 */
export function getTelegramUrl(phoneOrUsername?: string | null): string {
  if (!phoneOrUsername) return '#'
  const clean = phoneOrUsername.trim().replace(/\s+/g, '')
  if (!clean) return '#'

  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    return clean
  }
  if (clean.startsWith('@')) {
    return `https://t.me/${clean.substring(1)}`
  }
  let phone = clean.replace(/[^0-9+]/g, '')
  if (phone.startsWith('0')) {
    phone = '+855' + phone.substring(1)
  } else if (!phone.startsWith('+') && phone.length >= 8) {
    phone = '+' + phone
  }
  return `https://t.me/${phone}`
}

/**
 * Returns null if input is empty or invalid, otherwise returns the https://t.me/... link.
 * Useful for conditional rendering (v-if).
 */
export function formatTelegramUrl(input?: string | null): string | null {
  const url = getTelegramUrl(input)
  return url === '#' ? null : url
}

/**
 * Opens a Telegram chat directly in a new window/tab safely.
 */
export function openTelegram(phoneOrUsername?: string | null): boolean {
  if (typeof window === 'undefined') return false
  const url = formatTelegramUrl(phoneOrUsername)
  if (!url) return false
  window.open(url, '_blank', 'noopener,noreferrer')
  return true
}
