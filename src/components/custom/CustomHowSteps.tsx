import { getTranslations } from 'next-intl/server'

/** The maker's four steps (`Custom.how`), on its landing and use-case pages; the same text is their HowTo JSON-LD. */
export const CUSTOM_STEP_COUNT = 4

export const customSteps = async (): Promise<{ title: string; text: string }[]> => {
  const t = await getTranslations('Custom.how')
  return Array.from({ length: CUSTOM_STEP_COUNT }, (_, index) => ({ title: t(`step${index + 1}Title`), text: t(`step${index + 1}`) }))
}

export const CustomHowSteps = async () => (
  <ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
    {(await customSteps()).map(({ title, text }, index) => (
      <li key={index} className='panel flex flex-col gap-3 p-5'>
        <span className='flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink-900 bg-sun-300 font-display font-extrabold'>
          {index + 1}
        </span>
        <h3 className='font-display text-h3 font-bold'>{title}</h3>
        <p className='text-ink-700'>{text}</p>
      </li>
    ))}
  </ol>
)
