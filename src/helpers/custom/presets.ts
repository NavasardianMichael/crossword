import type { CustomUseCase } from '@constants/routes'
import type { CustomProject } from './project'

/**
 * How the maker starts on each use-case page (`docs/CUSTOM_PLAN.md`, decided 2026-12-08). Only the
 * defaults of a new project: the creator can change every one of them.
 */
type Preset = Partial<Pick<CustomProject, 'format' | 'wordBank' | 'answerKey' | 'helpAllowed'>> & {
  /** Opens "Title and extras" and suggests a message for whoever solves it. */
  promptMessage?: boolean
  /** The language field speaks of the language being learnt. */
  learning?: boolean
}

export const CUSTOM_PRESETS: Record<CustomUseCase, Preset> = {
  teachers: { format: 'classic', answerKey: true, wordBank: true, helpAllowed: false },
  kids: { format: 'classic', wordBank: true, helpAllowed: true },
  gifts: { helpAllowed: true, promptMessage: true },
  learners: { wordBank: true, helpAllowed: true, learning: true },
}

/** The project fields a preset sets. */
export const presetFields = (useCase: CustomUseCase | undefined): Partial<CustomProject> => {
  if (!useCase) return {}
  const { promptMessage: _prompt, learning: _learning, ...fields } = CUSTOM_PRESETS[useCase]
  return fields
}
