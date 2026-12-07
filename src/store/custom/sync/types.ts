export type CustomSyncState = {
  /** When a sync last went through here (epoch ms): project lists and the open project read the device again. */
  syncedAt: number | null
}

export type CustomSyncActions = {
  /**
   * Takes the account's projects this device lacks or holds older, drops the ones deleted on another
   * device, then sends this device's edits and deletions. Signed out, it does nothing.
   */
  sync: () => Promise<void>
  /** Sends this device's edits and deletions now (a guest's projects too, once someone signs in). */
  push: () => Promise<void>
  /** The same, a few seconds after the last call: the editor saves at every pause in typing. */
  schedule: () => void
}
