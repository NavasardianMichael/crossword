import { goraEgetKorsord } from './gora-eget-korsord'
import { goraKorsord } from './gora-korsord'
import { korsordForBarn } from './korsord-for-barn'
import { korsordMedGlosor } from './korsord-med-glosor'
import { korsordPaAndraSprak } from './korsord-pa-andra-sprak'
import { losaKorsordTips } from './losa-korsord-tips'
import { personligtKorsord } from './personligt-korsord'
import { svenskaKorsord } from './svenska-korsord'
import { svensktKorsord } from './svenskt-korsord'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  goraKorsord,
  losaKorsordTips,
  svensktKorsord,
  korsordForBarn,
  goraEgetKorsord,
  personligtKorsord,
  korsordMedGlosor,
  korsordPaAndraSprak,
  svenskaKorsord,
]
