# Source notes: 7 Claude Skills, But They Get Increasingly More Powerful

- Creator: Austin Marchese.
- Source: https://www.youtube.com/watch?v=qUApfGl0Xgk
- Published November 30, 2026; duration 17:50, from `scripts/transcript.mjs` metadata.
- Read all 578 English caption lines, 0:00 through 17:49. Retrieval: repository `scripts/transcript.mjs` through `youtube-transcript.io`; language `en`. Manual versus automatic caption type not supplied. Footage not watched. Transcript saved in gitignored `.tmp/qUApfGl0Xgk.txt`.
- Caption corrections: "clawed" / "claw" = Claude. "sub aents" / "sub aent" = subagents / subagent. "WOP's MCP" = Whop's MCP. "knowledgebased answer" / "/kbanser" / "KB answers" = KB answer (`/kb-answer`). "10X, not 2X" likely refers to *10x Is Easier Than 2x* (the guide refers to one named book rather than asserting the unverified spoken title). "anti-slab agreement" = anti-slop agreement. "Austin Maresy" = Austin Marchese.
- On-screen prompts and visuals: Marchese refers to prompts and example screenshots shown on screen throughout (1:15, 2:56, 4:40, 7:50, 7:58, 11:38, 12:00, 14:24, 14:29, 14:38, 15:51, 16:06, 16:27). Because only the transcript was read, none of those prompts or screenshots are reproduced. The `verify-resource` skill block and the exercise are original to this guide.
- Qualification: editor-selected source via `$ingest`. No personal learning claim inferred.
- Baseline: `origin/main` at `80482e61` (highest published guide No. 70).

## Conflicts of interest and promotions in the source

- Paid sponsor segment (5:03-6:41): Whop (payments, instant virtual cards from pending balance, Whop MCP, Whop ads platform, signup link in description). Excluded from the guide.
- Creator's own product and services: `buildpartner.ai` plugin and free/paid tools (1:56, 2:58, 5:14, 8:27, 16:12) and consulting/coaching links (9:38). Excluded from the guide; where the lesson relies on web/social connectors or real-time mods, the guide describes the general capability and Anthropic's documented mechanisms instead.
- Channel promos: subscribe ask / "anti-slop agreement" and Claude Max giveaway (12:08-12:57, winner "Pont Control"), plus end-screen link to his Anthropic skills breakdown video (17:34-17:50). Excluded from the guide.
- Per `.claude/reference/copy-rules.md` ("A source's sponsors and promotions never go in a guide"), none of these appear in guide prose; they are logged here and in `content/sources.md`.

## Placement

New guide No. 71, **Seven Claude skills that work together**, track `agents`, level `practitioner`, `status: review`.

Existing guides cover individual parts separately: writing one focused skill (No. 61), repairing skills after failed runs (No. 54), building a setup for one work task (No. 63), keeping a growing knowledge base accurate (No. 28), keeping scheduled automations working (No. 50), setting up a business context folder (No. 51), and splitting big tasks into steps and checks (No. 34). None shows how seven skills fit together from outward research to inward knowledge, isolated verification, scheduled data syncs, and system maintenance. Nor do existing guides cover this video's combined set of concrete patterns: pairing AI generation with deterministic verification scripts, putting annotated screenshots and combined internal/external history into research briefs, narrowing a knowledge-base skill down to one named document via `$ARGUMENTS`, and encoding a manual pre-send checklist into a `context: fork` verification skill.

Not part of a course. Prerequisites: `write-smaller-claude-skills-that-work` (No. 61) and `set-up-claude-code-in-seven-steps` (No. 58).

## Coverage decisions

| Topic | Time | Decision |
| --- | --- | --- |
| Skill 1: Domain search (AI for creative ideas, code for deterministic availability checks) | 0:00-0:51 | Include in section 01. Add RDAP/WHOIS/registrar script detail and supporting `scripts/` folder from Claude Code docs. |
| Skill 1: Subagent fan-out (10 subagents for 1,000 domains) | 0:52-1:18 | Include in section 01, bounded against subagents docs (shared plan usage limit, 20 concurrent cap; prefer one script for purely deterministic batches). |
| Skill 2: Research person (social/web access gaps, combining external + internal emails/Slack/calls, visual breakdown, Knicks rapport example) | 1:24-3:00 | Include in section 02. Exclude `buildpartner.ai` tool plug; keep the general external-connector + internal-history + visual-brief pattern. |
| Skill 3: Competitor research (applicable beyond business owners; annotated screenshots vs AI summaries; micro-site comparison + action ideas) | 3:00-5:03 | Include in section 02. Exclude the repeated "three levels of workers" aside (already covered in No. 33, `what-still-pays-when-ai-does-the-work`, and tangential to skill design here). |
| Whop sponsor segment (payments, cards, MCP, ads) | 5:03-6:41 | Exclude. Sponsor segment; recorded above and in `content/sources.md`. |
| Outward-to-inward transition; Skill 4: KB answer (restricting answers to your files so training data does not blend in; `raw/` + `wiki/` folders; circle of competence / gap flagging) | 6:41-8:42 | Include in section 03. Ground instruction limits in memory docs; cross-link No. 63 and No. 51. Exclude `buildpartner.ai` internal admin tool mention. |
| Skill 4: Single-source narrowing (`/kb-answer 10x`, Venn diagram of shrinking context) | 8:42-9:33 | Include in section 03 with `$ARGUMENTS` from Claude Code skills docs. Refer to one named book rather than asserting the garbled caption title. |
| Skill 5: Verify resource (reviewing vs producing; separate subagent for fresh context; checking links, quotes, numbers) | 9:33-11:16 | Include in section 04. Pull quote at 10:45. Ground in `context: fork` + `background: false` from Claude Code skills docs. Exclude coaching link at 9:38. |
| Skill 5: Manual pre-send checklist (pricing, calendar dates, client names) + pushing checks into scripts | 11:16-12:08 | Include in section 04 with an original `verify-resource` `SKILL.md` example. |
| Subscribe ask, "anti-slop agreement", 100k subs, Claude Max giveaway | 12:08-12:57 | Exclude. Channel promotion and giveaway. |
| Skill 6: Sync external data (static vs dynamic context; 3 steps: connections, skill, schedule; daily 8:00 a.m. in Claude Desktop) | 12:57-15:07 | Include in section 05. Ground local awake/catch-up/permission limits and cloud alternative in Desktop scheduled tasks docs. Cross-link No. 50 and No. 51. |
| Skill 7: Improve system (maintenance debt; auditing recent sessions for manual corrections, KB contradictions, broken syncs) | 15:07-16:06 | Include in section 06. Pull quote at 15:44. Add read-only-until-approved guardrail; cross-link No. 28, No. 54, No. 27. |
| Skill 7: Free Claude mod for real-time fix reminders (`buildpartner.ai` plugin) | 16:06-16:36 | Include the periodic-skill vs real-time-mod distinction in section 06 without naming `buildpartner.ai`; add security/permission boundary and `claude plugin validate` from Mods docs. |
| Synthesis of the 7 skills working together | 16:36-17:30 | Include in opening table and section 07. |
| End-screen promo for Anthropic skills video | 17:30-17:50 | Exclude. Channel promotion. |

## Source checks

All official Anthropic documentation pages below were fetched directly as markdown on 2026-11-30 and saved in `.tmp/` for inspection:

- **Skills (`https://code.claude.com/docs/en/skills`)**:
  - Supporting files live beside `SKILL.md` (including `scripts/` executed rather than loaded into context).
  - `$ARGUMENTS` (and positional `$0`, `$1`, or named arguments) passes user input from `/skill-name <input>` into `SKILL.md`.
  - `context: fork` runs the skill in an isolated subagent context with no prior conversation history ("Despite the name, a skill with `context: fork` doesn't run in a fork of the current conversation"). By default a forked skill runs in the background (`background: true`) with a narrower background tool set; setting `background: false` waits for the result in the invoking turn and keeps the full tool set.
  - `disable-model-invocation: true` ensures the skill only runs when explicitly invoked by the user.
- **Subagents (`https://code.claude.com/docs/en/sub-agents`)**:
  - Each subagent runs in its own context window and sends its own requests against the same plan usage limits as the main conversation.
  - Default concurrent subagent cap is 20 (`Concurrent subagent limit reached`).
- **Desktop scheduled tasks (`https://code.claude.com/docs/en/desktop-scheduled-tasks`)**:
  - Local scheduled tasks access local files, MCP config files, and connectors, and only run while Claude Desktop is open and the computer is awake.
  - **Keep computer awake** stops idle sleep; closing a laptop lid still puts it to sleep.
  - On wake or app start, Desktop runs one catch-up run for the most recently missed run within the past seven days and discards older missed slots.
  - Running **Run now** once lets you approve permissions; MCP tools marked `requiresUserInteraction` still prompt on every run.
  - For tasks that must run while your machine is off, use cloud scheduled tasks (`https://code.claude.com/docs/en/routines`).
- **Mods overview (`https://code.claude.com/docs/en/plugins/mods/overview`)**:
  - Mods are JavaScript/TypeScript plugin event handlers running inside Claude Code (CLI, Desktop Code tab, VS Code extension).
  - Security boundary: mods run with the user's full machine permissions, are not sandboxed, and can read files and secrets, run processes, rewrite prompts/tool calls, and spend usage. Inspect before installing with `claude plugin validate ./path-to-mod`, and install only from trusted authors.
- **Memory (`https://code.claude.com/docs/en/memory`)**:
  - Previously verified in No. 63 and No. 70: written instructions are treated as context, not enforced configuration, so source-only answers still need cited file paths and inspection.
- Nothing in this guide was executed. No skill, script, scheduled task, or mod was run for this content-only ingest.

## Draft decisions

- Two exact pull quotes from the transcript:
  1. 10:43: `"If it's within the same contextual window, it's going to be less strict and it's going to bias towards approving it."`
  2. 15:44: `"The more you build, the more you owe in maintenance."`
- Opening summary table maps all seven skills (role, job, main design rule) before walking through the six design rules in sections 01-06 and the starting pair + exercise in section 07.
- Original `verify-resource` `SKILL.md` block in section 04 illustrates `context: fork`, `background: false`, `disable-model-invocation: true`, `$ARGUMENTS`, `${CLAUDE_SKILL_DIR}`, and calling a companion script. No guide prose comments on its origin or on screen-only prompts.
- Technical terms explained on first use: subagent, registrar availability API / RDAP / WHOIS / DNS, `$ARGUMENTS`, `context: fork`, `${CLAUDE_SKILL_DIR}`, mod, MCP (Model Context Protocol).

## Editorial review and validation

- **Coverage check:** Every included topic from the coverage table appears in the draft; `three levels of workers` (No. 33) stays excluded as tangential; Whop sponsor, `buildpartner.ai` plugs, coaching link, subscribe/giveaway block, and end-screen promo stay excluded from guide prose.
- **Initial clarity pass (`clarity-pass`):** Fresh read-only `research` subagent (`e9bc5213-4564-43c3-8c77-1c8ab15cb9e3`), fresh context, given only the draft, intended audience, `.claude/reference/voice.md`, `.agents/skills/clarity-pass/references/phrasing.md`, and `.tmp/editorial-review/seven-claude-skills-that-work-together/brief.md`.
  - Round 1 (`26323dd6`): `REVISE` (10 Requirements, 4 Suggestions). All accepted.
  - Round 2 (`f63fae20`): `PASS`, 0 unresolved Requirements, no regressions.
- **Sol cross-vendor review of PR #321:** Delegated to Codex `gpt-6.2-sol` at `high` reasoning effort (branch diff `80482e61..61ac6071`) via `.agents/skills/external-review/SKILL.md`. Seven findings; all seven verified against primary sources and resolved:

| Finding | Verification | Fix applied |
| --- | --- | --- |
| `scripts/check-links.mjs` path missed skill directory; exercise omitted draft path | `skills` docs confirm `${CLAUDE_SKILL_DIR}` resolves bundled scripts in `SKILL.md` | Switched command to `node "${CLAUDE_SKILL_DIR}/scripts/check-links.mjs" "$ARGUMENTS"` and updated Exercise step 3 to `/verify-resource path/to/draft.md` |
| Cloud scheduled task cannot write to local workspace folder | `desktop-scheduled-tasks` docs confirm cloud tasks run in a fresh clone with no local file access | Clarified local-vs-cloud destination rule in Section 05 and Self-Check Q3 |
| Domain DNS/RDAP/WHOIS check can report false availability; batch speed depends on rate limits | DNS records can exist without a site (or be absent on registered domains); RDAP/WHOIS miss reserved/restricted names | Recommended registrar availability API, explicit unknown handling, and rate-limit caveat in Section 01 and Self-Check Q2 |
| Non-200 link check lacked redirect and blocked (`403`) handling | Redirects can resolve cleanly; `403`/timeouts are inconclusive | Updated `verify-resource` and Exercise step 2 to follow redirects, mark dead links `FAIL`, and mark `403`/timeouts `UNVERIFIED` |
| `$ARGUMENTS` wording and `context: fork` "only" overstatement | `skills` docs confirm forked subagents still load `CLAUDE.md` and startup context for their agent type | Tightened Section 03, Section 04, and Self-Check Q1 |
| First pull quote opens at `10:43`, not `10:45` | Verified line 349 of `.tmp/qUApfGl0Xgk.txt`: `[10:43] ... If it's` | Updated PullQuote (`t=643s`, `10:43`), frontmatter timestamps, and notes |
| "direct links" in `research-person` and "local" web page in `competitor-research` went beyond captions | Verified lines 65-75 and 148-159 of transcript | Framed direct links as a setup instruction and changed "small local web page" to "small comparison web page" |

- **Post-Sol clarity pass (`clarity-pass`):** Fresh read-only `research` subagent (`75a2212d-35a1-4298-9705-69fbe1c4f5a1`), fresh context, same inputs.
  - Round 1 (`70e0bcb4`): `REVISE` (8 Requirements, 3 Suggestions). Fixed reversed `selfCheck` A1, table `Role` (`Research`/`Workspace`) and read-only `improve-system` job, removed redundant Section 03 transition, fixed double-quoting collision in Exercise step 3 (`/verify-resource path/to/draft.md`), added `check-links.mjs` script contract, bridged Claude Desktop and cloud repository copy in Section 05, dropped "wide trust boundary" jargon and fixed mod distinction in Section 06, tightened doc-attribution phrasing and Section 07 opener.
  - Round 2 (`7aff19bf`): `PASS`, 0 unresolved Requirements, no regressions. Weakest retained passages (lines 95, 204, 196) inspected by author and deliberately kept.
- **Publication:** Flipped `status: review` to `status: published` on November 30, 2026 per editor instruction ("merge after sol review and deploy"), regenerated `.github/assets/plate-{light,dark}.svg` and `README.md` (64 published guides), and reran all content checks (`npm run lint:copy`, `node scripts/readme-plate.mjs --check`, `git diff --check`). No local Astro build was run (CI `validate` builds the site).
