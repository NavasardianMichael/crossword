import { armyanskijKrossvord } from './armyanskij-krossvord'
import { chtoTakoeSkanvord } from './chto-takoe-skanvord'
import { kakRazgadyvatKrossvordy } from './kak-razgadyvat-krossvordy'
import { krossvordIzSvoihSlov } from './krossvord-iz-svoih-slov'
import { krossvordNaLyubomYazyke } from './krossvord-na-lyubom-yazyke'
import { krossvordNaRusskom } from './krossvord-na-russkom'
import { krossvordPoSlovarnymSlovam } from './krossvord-po-slovarnym-slovam'
import { krossvordVPodarok } from './krossvord-v-podarok'
import { krossvordyDlyaShkolnikov } from './krossvordy-dlya-shkolnikov'
import { sostavitKrossvordOnlajn } from './sostavit-krossvord-onlajn'
import type { Guide } from '../../types'

/** Russian guides, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  sostavitKrossvordOnlajn,
  kakRazgadyvatKrossvordy,
  chtoTakoeSkanvord,
  krossvordyDlyaShkolnikov,
  krossvordIzSvoihSlov,
  krossvordVPodarok,
  krossvordPoSlovarnymSlovam,
  krossvordNaLyubomYazyke,
  krossvordNaRusskom,
  armyanskijKrossvord,
]
