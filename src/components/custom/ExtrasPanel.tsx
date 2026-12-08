'use client'

import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCustomEditorStore } from '@store/custom/editor/store'
import { CUSTOM_MAX_INSTRUCTIONS_LENGTH, CUSTOM_MAX_MESSAGE_LENGTH, CUSTOM_MAX_TITLE_LENGTH } from '@constants/custom'
import { textDirection } from '@helpers/custom/languages'
import type { CustomProject } from '@helpers/custom/project'
import { Toggle } from '@components/ui/Toggle'
import { FIELD_CLASS } from './WordRows'

/**
 * What goes around the grid: a title and instructions (in the puzzle's language), the word bank,
 * the answer key page, help for solvers and the message shown when it is solved. All free to edit;
 * they take effect when the puzzle is printed or shared. `promptMessage` (the gifts page) opens it
 * and suggests a message for whoever solves it.
 */
export const ExtrasPanel = ({ project, promptMessage = false }: { project: CustomProject; promptMessage?: boolean }) => {
  const t = useTranslations('Custom.extras')
  const update = useCustomEditorStore.use.update()
  const ids = { title: useId(), instructions: useId(), message: useId(), messageNote: useId() }
  const dir = textDirection(project.lang)
  // Open from the start when something is already filled in; after that the creator decides.
  const [initiallyOpen] = useState(() => promptMessage || Boolean(project.title || project.instructions || project.completionMessage))

  return (
    <details className='group panel p-0' open={initiallyOpen || undefined}>
      <summary className='flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-display text-h3 font-bold [&::-webkit-details-marker]:hidden'>
        {t('title')}
        <ChevronDown aria-hidden className='size-5 transition-transform group-open:rotate-180' />
      </summary>
      <div className='flex flex-col gap-5 px-5 pb-5'>
        <div>
          <label htmlFor={ids.title} className='mb-1.5 block font-semibold text-ink-900'>
            {t('puzzleTitle')}
          </label>
          <input
            id={ids.title}
            value={project.title}
            onChange={(event) => update({ title: event.target.value })}
            maxLength={CUSTOM_MAX_TITLE_LENGTH}
            placeholder={t('titlePlaceholder')}
            lang={project.lang}
            dir={dir}
            className={FIELD_CLASS}
          />
        </div>
        <div>
          <label htmlFor={ids.instructions} className='mb-1.5 block font-semibold text-ink-900'>
            {t('instructions')}
          </label>
          <textarea
            id={ids.instructions}
            value={project.instructions}
            onChange={(event) => update({ instructions: event.target.value })}
            maxLength={CUSTOM_MAX_INSTRUCTIONS_LENGTH}
            rows={3}
            placeholder={t('instructionsPlaceholder')}
            lang={project.lang}
            dir={dir}
            className={FIELD_CLASS}
          />
        </div>

        <div className='flex flex-col gap-4 rounded-panel border-2 border-line-subtle bg-white p-4'>
          <Toggle checked={project.wordBank} onChange={(wordBank) => update({ wordBank })} label={t('wordBank')} description={t('wordBankHint')} />
          <Toggle checked={project.answerKey} onChange={(answerKey) => update({ answerKey })} label={t('answerKey')} description={t('answerKeyHint')} />
          <Toggle checked={project.helpAllowed} onChange={(helpAllowed) => update({ helpAllowed })} label={t('help')} description={t('helpHint')} />
        </div>

        <div>
          <label htmlFor={ids.message} className='mb-1.5 block font-semibold text-ink-900'>
            {t('message')}
          </label>
          <textarea
            id={ids.message}
            value={project.completionMessage}
            onChange={(event) => update({ completionMessage: event.target.value })}
            maxLength={CUSTOM_MAX_MESSAGE_LENGTH}
            rows={2}
            placeholder={t(promptMessage ? 'messagePlaceholderGift' : 'messagePlaceholder')}
            aria-describedby={ids.messageNote}
            lang={project.lang}
            dir={dir}
            className={FIELD_CLASS}
          />
          <p id={ids.messageNote} className='mt-1 text-body-sm text-ink-500'>
            {t('messageNote')}
          </p>
        </div>
      </div>
    </details>
  )
}
