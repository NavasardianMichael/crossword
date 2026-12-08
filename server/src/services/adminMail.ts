import { config } from '../config.js'
import { type InternalMailPayload, isMailConfigured, sendInternalMail } from '../lib/mail.js'

/**
 * Mail to the admin inbox (the mail engine's internal endpoint): payments (`paymentNotifications.ts`)
 * and custom pages unlisted after reports (`customListing.ts`). Best effort: nothing here throws.
 */

/**
 * Sent only in production: a dev machine with the mail engine configured (for verification
 * mail) would otherwise fill the admin inbox with sandbox purchases. Elsewhere it prints.
 */
export const deliver = async (payload: InternalMailPayload): Promise<void> => {
  if (config.nodeEnv !== 'production') {
    const lines = Object.entries(payload.details ?? {}).map(([key, value]) => (value === '' ? key : `  ${key}: ${String(value)}`))
    console.log(`[notify] ${payload.subject} (not sent outside production)\n${payload.body}\n${lines.join('\n')}`)
    return
  }
  if (!isMailConfigured()) {
    console.error(`[notify] "${payload.subject}" not sent: MAIL_API_URL or MAIL_API_KEY is empty`)
    return
  }
  const result = await sendInternalMail(payload)
  if (!result.ok) console.error(`[notify] "${payload.subject}" not sent: ${result.status} ${result.message}`)
}

export const attempt = async (label: string, send: () => Promise<void>): Promise<void> => {
  try {
    await send()
  } catch (error) {
    console.error(`[notify] ${label} mail failed`, error instanceof Error ? error.message : error)
  }
}

