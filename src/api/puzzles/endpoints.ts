export const ENDPOINTS = {
  puzzles: '/puzzles',
  puzzle: (id: string) => `/puzzles/${encodeURIComponent(id)}`,
  report: (id: string) => `/puzzles/${encodeURIComponent(id)}/report`,
  result: (id: string) => `/puzzles/${encodeURIComponent(id)}/result`,
  help: (id: string) => `/puzzles/${encodeURIComponent(id)}/help`,
  print: (id: string) => `/puzzles/${encodeURIComponent(id)}/print`,
  printDone: (id: string, receipt: string) => `/puzzles/${encodeURIComponent(id)}/print/${encodeURIComponent(receipt)}/done`,
  plays: '/puzzles/plays',
  samples: '/samples',
  daily: (locale: string) => `/daily/${encodeURIComponent(locale)}`,
} as const
