export const ENDPOINTS = {
  layout: '/custom/layout',
  print: '/custom/print',
  printDone: (receipt: string) => `/custom/print/${encodeURIComponent(receipt)}/done`,
} as const
