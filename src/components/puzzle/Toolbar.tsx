'use client'

import { useEffect, useState } from 'react'
import { Dropdown, type MenuProps } from 'antd'
import {
  CheckCheck,
  ChevronRight,
  Coins,
  Eraser,
  Eye,
  FileDown,
  Flag,
  ListOrdered,
  Maximize,
  Minimize,
  MoreHorizontal,
  Plus,
  Settings2,
  Share2,
} from 'lucide-react'
import { useFormatter, useTranslations } from 'next-intl'
import { usePlayStore, usePlayStoreBase } from '@store/puzzle/play/store'
import type { Scope } from '@store/puzzle/play/types'
import { toast } from '@store/toast/store'
import { CLEAR_WRONG_CREDITS, HELP_SCOPES as SCOPES, type HelpAction, helpCredits, REVEAL_CREDITS } from '@constants/puzzle'
import { billingRefusal } from '@helpers/billing'
import { cn } from '@helpers/cn'
import { classifyError } from '@helpers/error'
import { scopeCells, wouldCheck } from '@helpers/puzzle/check'
import { PaymentRefusalDialog } from '@components/billing/CreditsRefusalDialog'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { Toggle } from '@components/ui/Toggle'
import { PdfDialog } from './PdfDialog'
import { ReportDialog } from './ReportDialog'
import { Timer } from './Timer'

/**
 * Tools around the grid, in one row: the clock, check and reveal (letter, word or whole
 * puzzle, each with its price; a whole reveal asks first), and a "more" menu with clearing wrong
 * letters (paid too), settings, a PDF and reporting a bad clue (sharing and a new puzzle sit beside
 * the heading, in `PuzzleBoard`). The server charges for help before the board changes, and a
 * refusal opens the credits dialog. A check's answer is a toast; a scope with nothing to check is greyed out.
 *
 * `compact` (the game layout's top bar): the clock and one menu holding every action — a new
 * puzzle, sharing and the clue list first, then check and reveal as submenus, then the rest.
 *
 * `fullscreen`: the toggle into and out of `FocusBoard` (a button, or an item of the compact
 * menu); while it is active only the actions show, without the clock.
 *
 * A published custom puzzle (`help` free or off): help carries no price, or is not offered at
 * all; there is no new puzzle, PDF or clue report.
 */
type ToolbarProps = {
  compact?: { onNewPuzzle?: () => void; onShare: () => void; onShowClues?: () => void; creating?: boolean }
  fullscreen?: { active: boolean; onToggle: () => void }
  className?: string
}

type Overlay = 'none' | 'confirmReveal' | 'settings' | 'pdf' | 'report'

const icon = 'size-4'

export const Toolbar = ({ compact, fullscreen, className }: ToolbarProps) => {
  const t = useTranslations('Play')
  const tAll = useTranslations()
  const format = useFormatter()
  const puzzle = usePlayStore.use.puzzle()
  const pool = usePlayStore((state) => state.source?.kind === 'pool')
  const help = usePlayStore.use.help()
  const status = usePlayStore.use.status()
  const settings = usePlayStore.use.settings()
  const check = usePlayStore.use.check()
  const reveal = usePlayStore.use.reveal()
  const helping = usePlayStore.use.helping()
  const helpError = usePlayStore.use.helpError()
  const dismissHelpError = usePlayStore.use.dismissHelpError()
  const clearWrong = usePlayStore.use.clearWrong()
  const setSetting = usePlayStore.use.setSetting()
  // Which check scopes have a letter to check, as bits (1 letter, 2 word, 4 puzzle): one number, so the
  // selector returns the same value until the answer changes.
  const checkable = usePlayStore(({ puzzle, model, cursor, entries, marks }) =>
    puzzle && model
      ? SCOPES.reduce((bits, scope, i) => (wouldCheck(entries, marks, scopeCells(puzzle, model, cursor, scope)) ? bits | (1 << i) : bits), 0)
      : 0
  )
  const [overlay, setOverlay] = useState<Overlay>('none')
  // The refused help's price outlives the error while the dialog animates out.
  const [refusedPrice, setRefusedPrice] = useState(0)
  const helpErrorPrice = helpError ? helpCredits(helpError.action, helpError.scope) : null
  if (helpErrorPrice !== null && helpErrorPrice !== refusedPrice) setRefusedPrice(helpErrorPrice)

  // Credits refusals have their dialog; anything else (offline, a server error) is a toast.
  useEffect(() => {
    if (!helpError || billingRefusal(helpError.error)) return
    toast(tAll(`Errors.${classifyError(helpError.error).kind}`), 'error')
    dismissHelpError()
  }, [helpError, tAll, dismissHelpError])

  // A check's answer is shown too, not only announced: an all-correct check leaves the grid as it was.
  // Subscribed, so only answers that arrive while mounted: another layout's toolbar does not repeat one.
  useEffect(
    () =>
      usePlayStoreBase.subscribe(({ announcement }, previous) => {
        if (!announcement || announcement === previous.announcement) return
        if (announcement.key === 'checked') toast(t('announce.checked', announcement.values as Record<string, number>), 'info')
        else if (announcement.key === 'allCorrect') toast(t('announce.allCorrect'), 'success')
      }),
    [t]
  )

  if (!puzzle) return null
  const playing = status === 'playing'
  const busy = Boolean(helping)
  const close = () => setOverlay('none')

  /** A menu label with its price after it: the number, then the coin. Free help has none. */
  const priced = (text: string, credits: number) =>
    help !== 'paid' ? (
      text
    ) : (
      <span className='flex items-center justify-between gap-4'>
        <span>{text}</span>
        <span className='flex items-center gap-1 text-caption font-bold text-ink-500'>
          <span aria-hidden className='tabular-nums'>
            {format.number(credits)}
          </span>
          <Coins aria-hidden className='size-3.5 shrink-0 text-coral-600' />
          <span className='sr-only'>{tAll('Billing.credits', { count: credits })}</span>
        </span>
      </span>
    )

  // Keyed `check:word`, `reveal:puzzle`…: the compact menu holds both sets at once.
  const scopeItems = (action: Exclude<HelpAction, 'clearWrong'>) =>
    SCOPES.map((scope, i) => ({
      key: `${action}:${scope}`,
      label: priced(t(`${action}.${scope}`), helpCredits(action, scope)),
      // An empty or already-marked letter has nothing to check: greyed out, rather than a silent answer.
      disabled: action === 'check' && !(checkable & (1 << i)),
    }))

  const helps = help !== 'off'
  const moreItems: MenuProps['items'] = [
    ...(helps
      ? [
          {
            key: 'clearWrong',
            label: priced(t('clearWrong'), CLEAR_WRONG_CREDITS),
            icon: <Eraser aria-hidden className={icon} />,
            disabled: !playing || busy,
          },
        ]
      : []),
    { key: 'settings', label: t('settings.label'), icon: <Settings2 aria-hidden className={icon} /> },
    ...(pool
      ? [
          { key: 'pdf', label: t('pdf.open'), icon: <FileDown aria-hidden className={icon} /> },
          { key: 'report', label: t('report.open'), icon: <Flag aria-hidden className={icon} /> },
        ]
      : []),
  ]
  const compactItems: MenuProps['items'] = [
    ...(compact?.onNewPuzzle
      ? [{ key: 'newPuzzle', label: t('newPuzzle'), icon: <Plus aria-hidden className={icon} /> }]
      : []),
    { key: 'share', label: t('share'), icon: <Share2 aria-hidden className={icon} /> },
    ...(compact?.onShowClues
      ? [{ key: 'clues', label: t('allClues'), icon: <ListOrdered aria-hidden className={icon} /> }]
      : []),
    ...(fullscreen
      ? [{ key: 'fullscreen', label: t('fullscreen.enter'), icon: <Maximize aria-hidden className={icon} /> }]
      : []),
    { type: 'divider' },
    ...(helps
      ? [
          {
            key: 'check',
            label: t('check.label'),
            icon: <CheckCheck aria-hidden className={icon} />,
            disabled: !playing || busy,
            children: scopeItems('check'),
          },
          {
            key: 'reveal',
            label: t('reveal.label'),
            icon: <Eye aria-hidden className={icon} />,
            disabled: !playing || busy,
            children: scopeItems('reveal'),
          },
          { type: 'divider' as const },
        ]
      : []),
    ...moreItems,
  ]

  const onMenu: MenuProps['onClick'] = ({ key }) => {
    const [action, scope] = key.split(':') as [string, Scope | undefined]
    if (action === 'check') void check(scope!)
    else if (action === 'reveal') {
      if (scope === 'puzzle') setOverlay('confirmReveal')
      else void reveal(scope!)
    } else if (action === 'clearWrong') void clearWrong()
    else if (action === 'clues') compact?.onShowClues?.()
    else if (action === 'share') compact?.onShare()
    else if (action === 'newPuzzle') compact?.onNewPuzzle?.()
    else if (action === 'fullscreen') fullscreen?.onToggle()
    else setOverlay(action as Overlay)
  }

  const tool = 'h-11 gap-1.5 px-3 sm:px-4'
  const label = 'hidden sm:inline'

  const tools = compact ? (
    <Dropdown
      trigger={['click']}
      placement='bottomRight'
      // Submenus open on a tap, not a hover; a short screen scrolls the menu, not the page.
      menu={{
        items: compactItems,
        onClick: onMenu,
        triggerSubMenuAction: 'click',
        // antd's own arrow is labelled "right", which would join the item's name.
        expandIcon: <ChevronRight aria-hidden className='ms-auto size-4 text-ink-500 rtl:-scale-x-100' />,
        className: 'max-h-[calc(100dvh-5rem)] overflow-y-auto',
      }}
    >
      <Button
        variant='outline'
        size='sm'
        className='h-11 px-3'
        aria-label={t('more')}
        loading={compact.creating}
        icon={<MoreHorizontal aria-hidden className='size-5' />}
      />
    </Dropdown>
  ) : (
    <>
      {helps ? (
        <>
          <Dropdown
            disabled={!playing || busy}
            trigger={['click']}
            menu={{ items: scopeItems('check'), onClick: onMenu }}
          >
            <Button
              variant='secondary'
              size='sm'
              className={tool}
              aria-label={t('check.label')}
              loading={helping?.action === 'check'}
              icon={<CheckCheck aria-hidden className='size-5' />}
            >
              <span className={label}>{t('check.label')}</span>
            </Button>
          </Dropdown>
          <Dropdown
            disabled={!playing || busy}
            trigger={['click']}
            menu={{ items: scopeItems('reveal'), onClick: onMenu }}
          >
            <Button
              variant='sun'
              size='sm'
              className={tool}
              aria-label={t('reveal.label')}
              loading={helping?.action === 'reveal'}
              icon={<Eye aria-hidden className='size-5' />}
            >
              <span className={label}>{t('reveal.label')}</span>
            </Button>
          </Dropdown>
        </>
      ) : null}
      <Dropdown trigger={['click']} placement='bottomRight' menu={{ items: moreItems, onClick: onMenu }}>
        <Button
          variant='outline'
          size='sm'
          className='h-11 px-3'
          aria-label={t('more')}
          loading={helping?.action === 'clearWrong'}
          icon={<MoreHorizontal aria-hidden className='size-5' />}
        />
      </Dropdown>
      {fullscreen ? (
        <Button
          variant='outline'
          size='sm'
          className='h-11 px-3'
          aria-label={t(fullscreen.active ? 'fullscreen.exit' : 'fullscreen.enter')}
          aria-pressed={fullscreen.active}
          onClick={fullscreen.onToggle}
          icon={
            fullscreen.active ? (
              <Minimize aria-hidden className='size-5' />
            ) : (
              <Maximize aria-hidden className='size-5' />
            )
          }
        />
      ) : null}
    </>
  )

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {fullscreen?.active ? null : <Timer />}
      <div className='ms-auto flex items-center gap-2'>{tools}</div>

      <Dialog
        open={overlay === 'confirmReveal'}
        onClose={close}
        title={t('reveal.confirmTitle')}
        description={t('reveal.confirmText')}
        footer={
          <>
            <Button variant='ghost' size='sm' onClick={close}>
              {t('reveal.cancel')}
            </Button>
            <Button
              variant='sun'
              size='sm'
              onClick={() => {
                close()
                void reveal('puzzle')
              }}
            >
              {t('reveal.confirm')}
            </Button>
          </>
        }
      >
        {help === 'paid' ? (
          <p className='rounded-control border-2 border-line-subtle bg-sun-100 p-3 text-center text-body-sm font-bold'>
            {tAll('Billing.helpCost', { count: REVEAL_CREDITS.puzzle })}
          </p>
        ) : null}
      </Dialog>
      <PaymentRefusalDialog error={helpError?.error} onClose={dismissHelpError} price={refusedPrice} subject='help' />
      <Dialog open={overlay === 'settings'} onClose={close} title={t('settings.label')} variant='sheet'>
        <div className='flex flex-col gap-5'>
          <Toggle
            label={t('settings.skipFilled')}
            description={t('settings.skipFilledHint')}
            checked={settings.skipFilled}
            onChange={(value) => setSetting('skipFilled', value)}
          />
        </div>
      </Dialog>
      {pool ? (
        <>
          <PdfDialog open={overlay === 'pdf'} onClose={close} />
          <ReportDialog open={overlay === 'report'} onClose={close} />
        </>
      ) : null}
    </div>
  )
}
