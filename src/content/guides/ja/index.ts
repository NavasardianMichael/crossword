import { gaikokugoKurosuwaado } from './gaikokugo-kurosuwaado'
import { kodomoMukeKurosuwaado } from './kodomo-muke-kurosuwaado'
import { kurosuwaadoJisaku } from './kurosuwaado-jisaku'
import { kurosuwaadoNoTokikata } from './kurosuwaado-no-tokikata'
import { kurosuwaadoNoTsukurikata } from './kurosuwaado-no-tsukurikata'
import { kurosuwaadoPurezento } from './kurosuwaado-purezento'
import { nihongoKurosuwaado } from './nihongo-kurosuwaado'
import { tangoKurosuwaado } from './tango-kurosuwaado'
import { yajirushiKurosuwaado } from './yajirushi-kurosuwaado'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  kurosuwaadoNoTsukurikata,
  kurosuwaadoNoTokikata,
  yajirushiKurosuwaado,
  kodomoMukeKurosuwaado,
  kurosuwaadoJisaku,
  kurosuwaadoPurezento,
  tangoKurosuwaado,
  gaikokugoKurosuwaado,
  nihongoKurosuwaado,
]
