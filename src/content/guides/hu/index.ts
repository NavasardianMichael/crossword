import { keresztrejtvenyAjandekba } from './keresztrejtveny-ajandekba'
import { keresztrejtvenyBarmilyenNyelven } from './keresztrejtveny-barmilyen-nyelven'
import { keresztrejtvenyFejtesTippek } from './keresztrejtveny-fejtes-tippek'
import { keresztrejtvenyGyerekeknek } from './keresztrejtveny-gyerekeknek'
import { keresztrejtvenyKeszites } from './keresztrejtveny-keszites'
import { keresztrejtvenySajatSzavakkal } from './keresztrejtveny-sajat-szavakkal'
import { magyarKeresztrejtveny } from './magyar-keresztrejtveny'
import { skandinavRejtveny } from './skandinav-rejtveny'
import { szokincsKeresztrejtveny } from './szokincs-keresztrejtveny'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  keresztrejtvenyKeszites,
  keresztrejtvenyFejtesTippek,
  skandinavRejtveny,
  keresztrejtvenyGyerekeknek,
  keresztrejtvenySajatSzavakkal,
  keresztrejtvenyAjandekba,
  szokincsKeresztrejtveny,
  keresztrejtvenyBarmilyenNyelven,
  magyarKeresztrejtveny,
]
