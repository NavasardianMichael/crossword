import { comoResolverPalavrasCruzadas } from './como-resolver-palavras-cruzadas'
import { criarPalavrasCruzadas } from './criar-palavras-cruzadas'
import { cruzadinhaDeVocabulario } from './cruzadinha-de-vocabulario'
import { palavrasCruzadasDePresente } from './palavras-cruzadas-de-presente'
import { palavrasCruzadasDiretas } from './palavras-cruzadas-diretas'
import { palavrasCruzadasEmPortugues } from './palavras-cruzadas-em-portugues'
import { palavrasCruzadasEmQualquerIdioma } from './palavras-cruzadas-em-qualquer-idioma'
import { palavrasCruzadasParaCriancas } from './palavras-cruzadas-para-criancas'
import { palavrasCruzadasPersonalizadas } from './palavras-cruzadas-personalizadas'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  criarPalavrasCruzadas,
  comoResolverPalavrasCruzadas,
  palavrasCruzadasDiretas,
  palavrasCruzadasParaCriancas,
  palavrasCruzadasPersonalizadas,
  palavrasCruzadasDePresente,
  cruzadinhaDeVocabulario,
  palavrasCruzadasEmQualquerIdioma,
  palavrasCruzadasEmPortugues,
]
