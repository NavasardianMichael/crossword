'use client'

import { useState } from 'react'
import { customPublishAPI } from '@api/custom/main'
import { useBillingStore } from '@store/billing/store'
import { useCustomEditorStore } from '@store/custom/editor/store'
import { trackEvent } from '@helpers/analytics'
import { billingRefusal } from '@helpers/billing'
import { type CustomProject, filledRows, publishKey } from '@helpers/custom/project'
import { classifyError } from '@helpers/error'
import { reportError } from '@helpers/reportError'

/**
 * Publishes a custom puzzle (paid): the server lays the words out again and writes the page, and
 * the project remembers it, so the next publish updates the same link. `notYours`: the page was
 * published by another device or account (or no longer exists) — the project forgets it, and the
 * next publish makes a new page.
 */
export type PublishOutcome = 'done' | 'refused' | 'notYours' | 'failed'

export const useCustomPublish = () => {
  const update = useCustomEditorStore.use.update()
  const apply = useBillingStore.use.apply()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<unknown>(null)

  const publish = async (project: CustomProject): Promise<PublishOutcome> => {
    if (project.seed === null) return 'failed'
    setPending(true)
    setError(null)
    const puzzleId = project.published?.id
    try {
      const rows = filledRows(project)
      const answer = await customPublishAPI({
        lang: project.lang,
        format: project.format,
        seed: project.seed,
        items: rows,
        puzzleId,
        projectId: project.id,
        title: project.title.trim(),
        instructions: project.instructions.trim(),
        wordBank: project.wordBank,
        helpAllowed: project.helpAllowed,
        completionMessage: project.completionMessage.trim(),
      })
      if (answer.billing) apply(answer.billing)
      update({ published: { id: answer.id, version: answer.version, key: publishKey(project) } })
      trackEvent('custom_published', { format: project.format, words: rows.length, republish: Boolean(puzzleId) })
      return 'done'
    } catch (caught) {
      const { status } = classifyError(caught)
      if (puzzleId && (status === 403 || status === 404)) {
        update({ published: null })
        return 'notYours'
      }
      setError(caught)
      reportError(caught, 'custom:publish', { silent: true })
      return billingRefusal(caught) ? 'refused' : 'failed'
    } finally {
      setPending(false)
    }
  }

  return { publish, pending, error, dismissError: () => setError(null) }
}
