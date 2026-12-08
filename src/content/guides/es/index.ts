import { autodefinidos } from './autodefinidos'
import { comoResolverCrucigramas } from './como-resolver-crucigramas'
import { crearCrucigrama } from './crear-crucigrama'
import { crucigramaConTusPropiasPalabras } from './crucigrama-con-tus-propias-palabras'
import { crucigramaDeVocabulario } from './crucigrama-de-vocabulario'
import { crucigramaEnCualquierIdioma } from './crucigrama-en-cualquier-idioma'
import { crucigramaPersonalizadoRegalo } from './crucigrama-personalizado-regalo'
import { crucigramasEnEspanol } from './crucigramas-en-espanol'
import { crucigramasParaNinos } from './crucigramas-para-ninos'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  crearCrucigrama,
  comoResolverCrucigramas,
  autodefinidos,
  crucigramasParaNinos,
  crucigramaConTusPropiasPalabras,
  crucigramaPersonalizadoRegalo,
  crucigramaDeVocabulario,
  crucigramaEnCualquierIdioma,
  crucigramasEnEspanol,
]
