---
name: writing
description: "Use for text that leaves the session (READMEs, docs, site and UI copy, emails, release notes, application answers) or to unslop, humanize, voice-match, or audit a draft for AI tells. Use normal prose for deliverables."
---

# Writing

For prose that lives outside this session, read by someone who was not here. Write for the reader's next decision: find the job the text has to do, do it early, cut everything that does not help. Nothing that ships reads as machine-made, and nothing distinctive gets sanded off to get there.

Out of scope: session replies (Caveman governs those); commits and PR text (follow Codex instructions and repository Git conventions in normal prose); code, identifiers, error strings, quoted text (never reworded); research, legal, technical-reference, and book-chapter work when a specialized skill exists.

## Codex scope and precedence

This is the repository's standalone Codex writing skill. Load it directly from `.agents/skills/writing/SKILL.md`; it does not load a Claude workflow. Resolve `patterns.md` and `NOTICE.md` beside this file. Writing or reviewing does not authorize publishing, Git shipping, or sending messages.

Follow system, developer, and explicit user instructions first. Preserve code, identifiers, errors, and exact quotations. Style edits must never silently alter quoted evidence. For site publication, follow the copy rules' disclosed adaptation procedure; never call an edited quotation word-for-word.

For site copy and guides, read `.claude/reference/voice.md` and `.claude/reference/copy-rules.md` from the repository root. These shared editorial references govern the site's voice and hard gates; other Claude workflow instructions do not apply. Guide titles have a 41-character cap and section headings a 32-character cap. Apply the required layout pass. Recheck the references for current rules when writing.

Within those constraints, preserve the writer's supplied voice: sentence length, register, punctuation, and recurring phrases. Never upgrade casual to corporate. For other deliverables, use the writer's sample before these default rules. The em dash ban applies to newly authored prose, including voice-matched prose, unless the user explicitly overrides it.

## Before drafting

Settle silently: who reads this; what they should understand, decide, or do; what the prompt really asks (a challenge question may want judgment, not chronology); hard constraints; which facts carry the answer. Lead with those facts.

If the piece depends on the author's experience or judgment, use supplied notes first. Ask only for missing material that could change the answer: the relevant event, observation, decision, or result. Do not invent an anecdote or require an interview for routine or reference copy.

For substantive claims and recommendations, check the main claim, its support, and any exception that changes the advice. Reuse supplied evidence and source logs; verify material factual claims against those sources or other reliable evidence within scope. Model agreement is not verification. Narrow claims that exceed their support, retain consequential uncertainty, and flag evidence still needed. A sound recommendation needs no contrarian angle.

Keep these checks proportional and silent for routine drafting. A style-only request stays style-only: do not add research or substantive rewrites, and do not imply factual verification.

Form follows the job. Application answer: answer, one example, what it reveals. Email: purpose, context, next step. Explanation: answer, then how. Proposal: problem, recommendation, why. Memo: decision, then implications. Bio: most relevant work first. Essay: a claim, then earn it. Product copy: the user's outcome, never the product describing itself.

## Hard bans

- **Em dashes (U+2014) in authored prose.** No en-dash or double-hyphen stand-ins. Period, comma, colon, semicolon, parentheses; middle dot (U+00B7) for label separators.
- **Trailing periods on headings** and display text.
- **Negation pivots, every disguise.** "Not just X, it's Y", "The point isn't X. It's Y", "Not a X. Not a Y. A Z." Splitting across sentences does not cure it. Delete the denial half, open with the point. A negation survives only when it corrects a misconception the reader holds, after the positive claim.
- **Negative-definition headings** ("Synthesis, not summary"). Say what it is.
- **Death metaphors** for removal. Words are cut, a model is retired, a file is gone.
- **Coinages and insider jargon.** Would a smart reader outside the domain have to ask? Use the plain phrase. A term the reader owns is fine, glossed once.
- **"Why this matters" labels.** Stakes live inside the prose.
- **Invented specificity.** No claims, numbers, quotes, or sources the material lacks. Mark `[needs source]` or ask.

## Tells

Mannered prose substitutes metaphor and flourish for direct statement: "a dial worth turning" for "a parameter worth varying". The phrases display the writer instead of conveying the idea, and readers can tell. Say what you mean; when a literal phrase exists, use it. The lists below name the recurring forms. Catalog with before/after examples in `patterns.md`; open it when a tell is ambiguous.

- **Puffery and AI vocabulary.** pivotal, testament, landscape, groundbreaking, delve, crucial, showcase, robust, seamless, transformative, empower, streamline; leverage and utilize (use), facilitate (help). Full list: patterns 1, 4, 7.
- **Superficial -ing tails** ("highlighting the team's commitment"), **vague attribution** (experts agree), **copula dodges and inanimate actors** (serves as, "the decision emerged"), **fake structure** (rule of three, false ranges, synonym cycling).
- **Filler and empty adverbs.** in order to, it is important to note, at the end of the day, when it comes to, going forward; just, literally, honestly, actually, fundamentally. Hedging stacks collapse to one word. Pattern 25.
- **Rhetorical setups.** Throat-clearing ("Here's the thing", "Let me be clear"); faux-insight ("what nobody tells you"); colon reveals ("The best part: it learns."); dramatic fragmentation ("That's it. That's the whole thing."); self-answered questions, "Plot twist:"; metadiscourse ("this distinction matters", "as you can see"). State the point. Patterns 35-42.
- **Kicker endings and recaps.** A final aphorism or mic-drop line, "In conclusion". Delete; never rewrite into a better metaphor. End on the last concrete sentence or a plain next action.
- **Style tics.** Colon as mid-sentence hinge; bold on every noun; inline-header bullets that restate their label; Title Case headings; decorative emojis; curly quotes; uniform hyphenated compounds; bullets where prose reads better; a header over two sentences.
- **Marketing shapes.** "whether you're X or Y", "that's where X comes in", "say goodbye to", "imagine a", hedged benefits ("helps you to"), boilerplate CTAs, process bleed. Patterns 46-54.
- **Chatbot artifacts** (Great question, I hope this helps) and **abstract metaphor nouns** (substrate, wedge, paradigm, north star, flywheel). Pick the concrete word.

Words naming a real thing in the repo ("harness") are terms, not tells.

## Rules

- **Lead with the point.** If a paragraph's payoff could open it, move it up and cut the wind-up.
- **Say what it does, not how it feels.** Mechanism or number. A sentence that could move unchanged to another product or person is filler.
- **Protect the specific fact.** "Significantly faster" becomes the measured delta.
- **Show, do not label.** Cut commentary calling a point important, surprising, or subtle.
- **Earn every claim.** Never say passionate, innovative, hard-working, strategic, collaborative unless the sentence shows it.
- **Plain words, active voice, direct verbs.** "The compiler validates queries"; "decided", not "made a decision". Latinate dress-ups (prohibition, subsequent, corroborated, verbatim, ancillary, myriad) lose to the everyday phrase; pattern 31 lists the swaps. Never swap an accurate technical name for a vaguer one: precision wins only when the two truly conflict.
- **Natural combinations, not just familiar words.** Ask whether someone addressing this audience would actually put these words together. A phrase can be understandable and still sound unnatural. Prefer the direct action; preserve accurate technical terms and distinctive voice.
- **One idea per sentence.** Paragraphs run one to four sentences.
- **State the rule, skip the flourish.** No aphorism capstones, no justifying self-evident rules.
- **Don't tour the mechanism.** Say a thing has stages and what the end state buys; walk them only when the reader must choose. One example per claim, only if needed.
- **Stranger test.** A word with a domain and an everyday meaning ("fine", "weight") reads as the everyday one. Describe the observable thing, then what it means.
- **Name the thing before framing it.** "We use a skill called caveman", then the concept, if at all.
- **Self-contained passages.** If a paragraph only lands for someone who saw the artifact, show it or cut the passage.
- **Never talk down.** No framing that explains the reader to themselves.
- **Word-tic sweep.** A word repeated across a draft means the prose orbits an abstraction; rewrite those sentences concretely.
- **Titles are plain and specific.** Say what the reader gets, unopened.
- **Keep a voice.** Have a view. Vary sentence and paragraph shape; identical shapes in a row read as generated. First person where genuine. Sterile clean prose is still a tell.
- **Tell the making as it happened.** How something was built is a fact; verify it like one.
- **Read-aloud ease beats dense compression.** Shorter is better only when the sentence still reads cleanly in one breath. Unpack heavy front-loaded subjects that delay the verb, stacked hyphen or noun modifiers ("criteria-gated automated deploys" -> "automated deploys gated by strict checks"), abstract nouns standing in for people acting ("shifted its engineering time" -> "moved from"), parenthetical pile-ups, and phrases echoed in the next sentence.

## Editing someone else's draft

- Read the whole draft first. Note the core point and the voice: vocabulary, cadence, bluntness, humor, uncertainty, digressions. Unclear point: ask one question.
- Minimum effective edit. Fix tells, errors, repetition, tangles. Leave strong human sentences alone; cut in proportion to the slop present.
- Keep real hedges ("I think", "maybe") when they express actual uncertainty or spoken rhythm.
- Keep edge: opinions, blunt language, profanity, self-interruptions, asides that create context or tension.
- Keep structure unless it hurts the piece; if you reorganize, say why.
- Keep meaning. No new claims; unsourced ones get removed or flagged, never given an invented source.
- Asked only whether it reads as AI: per finding, the quoted line, the pattern name, a fix in a few words. No rewrite, no score, no guess at authorship; named patterns are evidence, detectors guess.

## Review sweep, in order

For substantive editorial review, first check support, recoverable meaning, essential caveats, and whether each section adds useful information or helps the reader act. Use the evidence already checked above. For a dedicated reader-understanding pass, use the repository's `clarity-pass` skill when available; it owns the restatement procedure.

1. Em dashes and stand-ins in authored prose: replace every one. Preserve exact quoted evidence and code as described above.
2. Trailing periods off headings.
3. Negation pivots, including split-sentence forms.
4. Jargon and fancy words: glossed, owned by the reader, or replaced.
5. Paragraphs past four sentences: split or cut.
6. Per paragraph: which sentence performs instead of informs? Delete it.
7. Last line a kicker or recap? Delete; end on the last concrete point.
8. Stranger-test captions, labels, double-reading words.
9. Repeated abstract nouns: rewrite the leaning sentences.
10. Title says what the reader gets?

For an editorial review, report the verdict separately from the deliverable: **PASS** (no applicable requirement remains) or **FAIL** (each violation named with its rule). Include substance and style in an overall verdict; missing required evidence prevents PASS. Label every remaining note **Requirement** or **Suggestion**; an open requirement means FAIL. Label style-only verdicts as such. Run the sweep silently for drafting tasks; keep review labels and working notes out of finished copy.

## Anti-patterns

- Trading one tell for another: em dashes into semicolon storms, a fancy word into a sidegrade synonym.
- Dropping a fact, caveat, or qualifier to remove a tell. Accuracy beats cleanliness.
- Sanitizing a distinctive voice into bland professional prose.
