import { comeRisolvereCruciverba } from './come-risolvere-cruciverba'
import { creareCruciverba } from './creare-cruciverba'
import { cruciverbaDidattico } from './cruciverba-didattico'
import { cruciverbaInItaliano } from './cruciverba-in-italiano'
import { cruciverbaInQualsiasiLingua } from './cruciverba-in-qualsiasi-lingua'
import { cruciverbaPerBambini } from './cruciverba-per-bambini'
import { cruciverbaPersonalizzato } from './cruciverba-personalizzato'
import { cruciverbaRegalo } from './cruciverba-regalo'
import { schemaSvedese } from './schema-svedese'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  creareCruciverba,
  comeRisolvereCruciverba,
  schemaSvedese,
  cruciverbaPerBambini,
  cruciverbaPersonalizzato,
  cruciverbaRegalo,
  cruciverbaDidattico,
  cruciverbaInQualsiasiLingua,
  cruciverbaInItaliano,
]
