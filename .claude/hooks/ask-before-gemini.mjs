// PreToolUse guard: anything that can call Gemini with the owner's key needs the owner's yes.
// - `i18n:sync` translates through Gemini, except its local modes (--from, --remove, --show);
// - the API (`pnpm dev`, `server:dev`, the server's own dev/start) runs the pool refill job, which
//   generates words, unless it is started with POOL_REFILL_ENABLED=false.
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

const translates = /i18n[:-]sync/.test(runs) && !/--(from|remove|show)=/.test(full)
const startsApi =
  (/\bpnpm (run )?(server:)?dev(?![\w:-])/.test(runs) ||
    /crossword-server (run )?(dev|start)(?![\w:-])/.test(runs) ||
    /\bsrc[\\/]index\.ts\b/.test(runs)) &&
  !/POOL_REFILL_ENABLED\W*=\W*false/.test(full)

if (translates || startsApi) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'ask',
        permissionDecisionReason: translates
          ? 'This calls Gemini with the owner’s key (i18n:sync). Local modes --from/--remove/--show do not.'
          : 'The API’s pool refill job can call Gemini. Start it with POOL_REFILL_ENABLED=false for checks, or confirm.',
      },
    })
  )
}
