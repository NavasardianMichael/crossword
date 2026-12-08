import { commentResoudreMotsCroises } from './comment-resoudre-mots-croises'
import { creerDesMotsCroises } from './creer-des-mots-croises'
import { motsCroisesAvecSesPropresMots } from './mots-croises-avec-ses-propres-mots'
import { motsCroisesDansToutesLesLangues } from './mots-croises-dans-toutes-les-langues'
import { motsCroisesEnFrancais } from './mots-croises-en-francais'
import { motsCroisesPersonnalisesCadeau } from './mots-croises-personnalises-cadeau'
import { motsCroisesPourEnfants } from './mots-croises-pour-enfants'
import { motsCroisesVocabulaire } from './mots-croises-vocabulaire'
import { motsFleches } from './mots-fleches'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  creerDesMotsCroises,
  commentResoudreMotsCroises,
  motsFleches,
  motsCroisesPourEnfants,
  motsCroisesAvecSesPropresMots,
  motsCroisesPersonnalisesCadeau,
  motsCroisesVocabulaire,
  motsCroisesDansToutesLesLangues,
  motsCroisesEnFrancais,
]
