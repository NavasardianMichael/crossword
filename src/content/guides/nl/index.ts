import { kruiswoordpuzzelAndereTalen } from './kruiswoordpuzzel-andere-talen'
import { kruiswoordpuzzelMaken } from './kruiswoordpuzzel-maken'
import { kruiswoordpuzzelMakenMetEigenWoorden } from './kruiswoordpuzzel-maken-met-eigen-woorden'
import { kruiswoordpuzzelOplossenTips } from './kruiswoordpuzzel-oplossen-tips'
import { kruiswoordpuzzelVoorKinderen } from './kruiswoordpuzzel-voor-kinderen'
import { kruiswoordpuzzelWoordenschat } from './kruiswoordpuzzel-woordenschat'
import { nederlandseKruiswoordpuzzel } from './nederlandse-kruiswoordpuzzel'
import { persoonlijkeKruiswoordpuzzel } from './persoonlijke-kruiswoordpuzzel'
import { zweedsePuzzel } from './zweedse-puzzel'
import type { Guide } from '../../types'

/** Guides in this language, in the order the hub lists them. */
export const guides: readonly Guide[] = [
  kruiswoordpuzzelMaken,
  kruiswoordpuzzelOplossenTips,
  zweedsePuzzel,
  kruiswoordpuzzelVoorKinderen,
  kruiswoordpuzzelMakenMetEigenWoorden,
  persoonlijkeKruiswoordpuzzel,
  kruiswoordpuzzelWoordenschat,
  kruiswoordpuzzelAndereTalen,
  nederlandseKruiswoordpuzzel,
]
