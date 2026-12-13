// PreToolUse guard: anything that can call Gemini with the owner's key needs the owner's yes.
// The API (`pnpm dev`, `server:dev`, the server's own dev/start) runs the pool refill job, which
// generates words, unless it is started with POOL_REFILL_ENABLED=false. (Copy is never
// machine-translated: `i18n:sync` only applies text written per language.)
let raw = ''
for await (const chunk of process.stdin) raw += chunk

let input
try {
  input = JSON.parse(raw)
} catch {
  process.exit(0)
}

const given = input.tool_input?.command
if (typeof given !== 'string') process.exit(0)
// Only what runs counts: text inside quotes or a heredoc (a commit message, an echo, a grep
// pattern) only mentions a command. The flag may be quoted (`$env:POOL_REFILL_ENABLED = 'false'`),
// so the exemptions read the full command.
const runs = given
  .replace(/<<-?\s*(['"]?)(\w+)\1[^\n]*\n[\s\S]*?\n\s*\2(?=\s|$)/g, ' ')
  .replace(/@'[\s\S]*?\n'@|@"[\s\S]*?\n"@/g, ' ')
  .replace(/'[^']*'/g, ' ')
  .replace(/"(?:\\.|[^"\\])*"/g, ' ')
  .replace(/\s+/g, ' ')
const full = given.replace(/\s+/g, ' ')

// The entry file counts only when a runner at the head of a command runs it (`tsx watch
// src/index.ts`, `node dist/src/index.js`, `pnpm exec tsx …`); reading it (`cat`, `sed`, `grep`)
// sends nothing to Gemini.
const runsEntry =
  // Linear: each `VAR=value ` prefix ends in whitespace, so the repeated group splits only one way.
  // eslint-disable-next-line security/detect-unsafe-regex
  /(^|[;&|(]|\b(exec|dlx|npx|bunx|then|do)\b)\s*(\w+=\S*\s+)*(tsx|node|ts-node|bun|nodemon)(\.exe)?\b[^;&|\n]*\b(src|dist)[\\/](src[\\/])?index\.[cm]?[jt]s\b/

const startsApi =
  (/\bpnpm (run )?(server:)?dev(?![\w:-])/.test(runs) ||
    /crossword-server (run )?(dev|start(:prod)?)(?![\w:-])/.test(runs) ||
    runsEntry.test(runs)) &&
  !/POOL_REFILL_ENABLED\W*=\W*false/.test(full)

if (startsApi) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'ask',
        permissionDecisionReason:
          'The API’s pool refill job can call Gemini. Start it with POOL_REFILL_ENABLED=false for checks, or confirm.',
      },
    })
  )
}
