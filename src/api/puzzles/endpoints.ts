export const ENDPOINTS = {
  puzzles: '/puzzles',
  puzzle: (id: string) => `/puzzles/${encodeURIComponent(id)}`,
  report: (id: string) => `/puzzles/${encodeURIComponent(id)}/report`,
  result: (id: string) => `/puzzles/${encodeURIComponent(id)}/result`,
  help: (id: string) => `/puzzles/${encodeURIComponent(id)}/help`,
  plays: '/puzzles/plays',
  samples: '/samples',
  daily: (locale: string) => `/daily/${encodeURIComponent(locale)}`,
} as const
