export const DEFAULT_API_BASE = 'https://api.beauty-diagram.com'
// Mirrors MAX_INLINE_SOURCE_BYTES on the server (beauty-diagram-app
// packages/api/src/lib/server/v1/source-validation.ts) and INLINE_SIZE_CAP in
// the CLI. Decimal, not 10*1024: the server compares against 10_000, and the
// old 5*1024 let sources in the 5001..5120 band pass here only to be 413'd.
export const ANON_SOURCE_BYTE_CAP = 10_000
export const FALLBACK_THEMES = [
  'classic', 'modern', 'slate', 'atlas', 'obsidian',
  'brutalist', 'atelier', 'blueprint', 'memphis',
] as const
