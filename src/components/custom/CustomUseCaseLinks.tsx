import { Gift, GraduationCap, Languages, type LucideIcon, Smile } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { CUSTOM_USE_CASES, type CustomUseCase, customUseCasePath } from '@constants/routes'
import { cn } from '@helpers/cn'
import { AppLink } from '@components/ui/bare/AppLink'

/** The maker's use-case pages as cards (crawlable links), on the landing and on each other's pages. */
const STYLES: Record<CustomUseCase, { icon: LucideIcon; tone: string }> = {
  teachers: { icon: GraduationCap, tone: 'bg-sky-200' },
  kids: { icon: Smile, tone: 'bg-sun-300' },
  gifts: { icon: Gift, tone: 'bg-coral-200' },
  learners: { icon: Languages, tone: 'bg-mint-300' },
}

export const CustomUseCaseLinks = async ({ except }: { except?: CustomUseCase }) => {
  const t = await getTranslations('CustomUseCases')
  return (
    <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
      {CUSTOM_USE_CASES.filter((useCase) => useCase !== except).map((useCase) => {
        const { icon: Icon, tone } = STYLES[useCase]
        return (
          <li key={useCase}>
            <AppLink
              href={customUseCasePath(useCase)}
              className='panel flex h-full flex-col gap-3 p-5 transition-transform hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-sky-300'
            >
              <span className={cn('flex size-11 items-center justify-center rounded-xl border-2 border-ink-900', tone)}>
                <Icon aria-hidden className='size-6' />
              </span>
              <span className='font-display text-h3 font-bold text-ink-900'>{t(`${useCase}.cardTitle`)}</span>
              <span className='text-ink-700'>{t(`${useCase}.cardText`)}</span>
            </AppLink>
          </li>
        )
      })}
    </ul>
  )
}
