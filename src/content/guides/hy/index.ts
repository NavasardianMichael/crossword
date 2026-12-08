import { barapashariKhachbar } from './barapashari-khachbar'
import { hayerenKhachbar } from './hayeren-khachbar'
import { inchpesLucelKhachbar } from './inchpes-lucel-khachbar'
import { khachbarCankacacLezvov } from './khachbar-cankacac-lezvov'
import { khachbarDprocakanneriHamar } from './khachbar-dprocakanneri-hamar'
import { khachbarKazmel } from './khachbar-kazmel'
import { khachbarNver } from './khachbar-nver'
import { khachbarSepakanBarerov } from './khachbar-sepakan-barerov'
import { skanvord } from './skanvord'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  khachbarKazmel,
  inchpesLucelKhachbar,
  skanvord,
  khachbarDprocakanneriHamar,
  khachbarSepakanBarerov,
  khachbarNver,
  barapashariKhachbar,
  khachbarCankacacLezvov,
  hayerenKhachbar,
]
