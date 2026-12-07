export const ENDPOINTS = {
  layout: '/custom/layout',
  print: '/custom/print',
  printDone: (receipt: string) => `/custom/print/${encodeURIComponent(receipt)}/done`,
  publish: '/custom/publish',
  puzzle: (id: string) => `/custom/puzzles/${encodeURIComponent(id)}`,
  start: (id: string) => `/custom/puzzles/${encodeURIComponent(id)}/start`,
  solve: (id: string) => `/custom/puzzles/${encodeURIComponent(id)}/solve`,
  results: (id: string) => `/custom/puzzles/${encodeURIComponent(id)}/results`,
  projects: '/custom/projects',
  projectRecords: '/custom/projects/records',
} as const
