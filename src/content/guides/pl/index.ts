import { jakRozwiazywacKrzyzowki } from './jak-rozwiazywac-krzyzowki'
import { jakZrobicKrzyzowke } from './jak-zrobic-krzyzowke'
import { krzyzowkaNaPrezent } from './krzyzowka-na-prezent'
import { krzyzowkaPanoramiczna } from './krzyzowka-panoramiczna'
import { krzyzowkaWDowolnymJezyku } from './krzyzowka-w-dowolnym-jezyku'
import { krzyzowkaZWlasnymiHaslami } from './krzyzowka-z-wlasnymi-haslami'
import { krzyzowkaZeSlowkami } from './krzyzowka-ze-slowkami'
import { krzyzowkiDlaDzieci } from './krzyzowki-dla-dzieci'
import { krzyzowkiPoPolsku } from './krzyzowki-po-polsku'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  jakZrobicKrzyzowke,
  jakRozwiazywacKrzyzowki,
  krzyzowkaPanoramiczna,
  krzyzowkiDlaDzieci,
  krzyzowkaZWlasnymiHaslami,
  krzyzowkaNaPrezent,
  krzyzowkaZeSlowkami,
  krzyzowkaWDowolnymJezyku,
  krzyzowkiPoPolsku,
]
