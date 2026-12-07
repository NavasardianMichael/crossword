import { ArrowDown, ArrowRight, CornerDownRight, CornerRightDown } from 'lucide-react'
import type { Arrow } from '@constants/puzzle'

/** What every drawn grid shares (the board, the maker's preview): scanword arrows and filler stickers. */
export const ARROW_ICONS: Record<Arrow, typeof ArrowRight> = {
  right: ArrowRight,
  down: ArrowDown,
  downRight: CornerDownRight,
  rightDown: CornerRightDown,
}

/** Where each arrow sits on the clue cell's edge: right-pointing on the end edge, down-pointing on the bottom. */
export const ARROW_POSITION: Record<Arrow, string> = {
  right: 'inset-e-0 top-1/2 -translate-y-1/2 translate-x-1/2 rtl:-translate-x-1/2',
  rightDown: 'inset-e-0 top-1/2 -translate-y-1/2 translate-x-1/2 rtl:-translate-x-1/2',
  down: 'bottom-0 inset-s-1/2 translate-y-1/2 -translate-x-1/2 rtl:translate-x-1/2',
  downRight: 'bottom-0 inset-s-1/2 translate-y-1/2 -translate-x-1/2 rtl:translate-x-1/2',
}

/** Scanword filler tiles: pastel stickers, so empty space reads as decoration, not a hole. */
export const STICKERS = [
  'bg-coral-100 [background-image:radial-gradient(var(--color-coral-200)_25%,transparent_26%)] [background-size:40%_40%]',
  'bg-teal-100 [background-image:radial-gradient(var(--color-teal-200)_25%,transparent_26%)] [background-size:50%_50%]',
  'bg-sun-100 [background-image:linear-gradient(45deg,var(--color-sun-200)_25%,transparent_25%,transparent_75%,var(--color-sun-200)_75%)] [background-size:50%_50%]',
  'bg-lavender-100 [background-image:radial-gradient(var(--color-lavender-200)_30%,transparent_31%)] [background-size:33%_33%]',
  'bg-mint-100 [background-image:linear-gradient(0deg,var(--color-mint-200)_20%,transparent_20%)] [background-size:100%_33%]',
  'bg-sky-100 [background-image:linear-gradient(90deg,var(--color-sky-200)_20%,transparent_20%)] [background-size:33%_100%]',
]
