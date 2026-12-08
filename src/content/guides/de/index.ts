import { kreuzwortraetselAlsGeschenk } from './kreuzwortraetsel-als-geschenk'
import { kreuzwortraetselAufDeutsch } from './kreuzwortraetsel-auf-deutsch'
import { kreuzwortraetselErstellen } from './kreuzwortraetsel-erstellen'
import { kreuzwortraetselFuerSchueler } from './kreuzwortraetsel-fuer-schueler'
import { kreuzwortraetselInJederSprache } from './kreuzwortraetsel-in-jeder-sprache'
import { kreuzwortraetselLoesenTipps } from './kreuzwortraetsel-loesen-tipps'
import { kreuzwortraetselMitEigenenWoertern } from './kreuzwortraetsel-mit-eigenen-woertern'
import { schwedenraetsel } from './schwedenraetsel'
import { vokabelKreuzwortraetsel } from './vokabel-kreuzwortraetsel'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  kreuzwortraetselErstellen,
  kreuzwortraetselLoesenTipps,
  schwedenraetsel,
  kreuzwortraetselFuerSchueler,
  kreuzwortraetselMitEigenenWoertern,
  kreuzwortraetselAlsGeschenk,
  vokabelKreuzwortraetsel,
  kreuzwortraetselInJederSprache,
  kreuzwortraetselAufDeutsch,
]
