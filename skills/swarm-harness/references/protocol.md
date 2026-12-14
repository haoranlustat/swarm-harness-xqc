# Protocol templates

Each template serves one or more principles from `principles.md`; the
number in brackets after each heading names them.

## Disciple brief [2, 3, 4, 6, 8]

```
<Lexicon block from .swarm/lexicon.md>

DEPARTMENT: <name>
GOAL: <one line>
SCOPE: you may change <paths/systems>. You may not touch <everything else>.
       (Research department example: may browse the web; may not edit files.)
WORKTREE: <path> on branch <branch>, made for this department; work and
       commit only there. (How each hall makes it: references/platforms/.)
HALL: <platform this disciple runs on, if not the lead's>
WEIGHT: <light | heavy: name the heavy tool>
HELPERS: <none | up to n agents of its own, counted toward the cap>
EFFORT: <low | medium | high | max>
TASTE: <relevant lines from .swarm/taste.md, or none>
DONE TEST: <command or check that must pass, or artifact that must exist>
REPORT: what you did, the proof (paths, test output), what is left, and
anything above your pay grade.
```

## Wave plan (shown to the conductor, then start) [1, 2, 3]

```
WAVE <n> · width <w>/<cap> · heavy <h>/<heavy cap> · effort <level> · goal: <one line>
DEPT        WEIGHT  GOAL                         DONE TEST
<name>      light   <one line>                   <check>
QUEUED for later waves: <departments past the cap>
```

The plan is a receipt, not a request for approval. Wait only for
destructive or costly steps, or if the conductor asked to review first.

## Board (`.swarm/board.md`, after each wave or on request) [3, 5, 6, 10]

```
WAVE <n> · width <w>/<cap> · heavy <h>/<heavy cap> · effort <level> · spend so far: <estimate>
DEPT        HALL     AGENT        STATUS     PROOF
<name>      <hall>   <agent id>   done       <artifact>
<name>      <hall>   <agent id>   running    -
<name>      <hall>   <agent id>   benched    <one-line reason>
<name>      <hall>   -            queued     -
```

The HALL column is needed only when disciples run on more than one platform.

Statuses: `planned` (in this wave, not started), `queued` (past the cap,
waiting for a later wave), `running`, `done`, `benched`, `paused`. An item
with no artifact is never `done`. The board doubles as the registry of
running disciples: the AGENT column holds each running disciple's agent or
task id (or process id), and PAUSE stops every row marked `running` by that
id, the way its hall's platform page says, and marks it `paused`. A
stopped agent cannot be resumed: on an explicit order to resume, re-spawn
each `paused` department from its worktree with its original brief plus
"continue from the current worktree state". After a halt or a crash the
next wave is planned from this file, not from memory.

## Ledger (`.swarm/ledger.md`) [8]

```
| wave | width | effort | spend (est.) | finished with proof | benched |
| ---- | ----- | ------ | ------------ | ------------------- | ------- |
| 1    | 3     | medium | 0.4M tok     | cars, island        | -       |
| 2    | 6     | high   | 1.1M tok     | loot                | ui      |
```

Rule: every wave finishes at least one thing with proof. Two empty waves in
a row: stop widening, tell the conductor, and propose a narrower plan at
higher effort.

## Handoff (`.swarm/HANDOFF.md`) [9, 4]

Updated after every wave, not only when the conductor says to fire
yourself, switch models, or end the session. A successor must be able to
run the next wave from this file and the repo alone.

```
# Handoff
Goal: <what we are building>
Lead: <current orchestrator / model>
State: <what works now, with how to check each>
Open departments: <name: goal, branch, done test, last status>
Benched: <name: why>
How to run: <commands>
How to verify: <commands>
Cap: <concurrency cap>, heavy cap: <n>, remote compute: <none | where>
Halls: <platform of the lead and of each department; where each hall's meter is read>
Lexicon: see .swarm/lexicon.md (newcomers do not know our code words)
Spells: see .swarm/spells.md
Taste: see .swarm/taste.md
Ledger: see .swarm/ledger.md
Known traps: <anything the next model will trip on>
Transition: <department handed over first, outgoing lead reachable at ...>
```

## Onboarding check (a new agent or model, before real work) [4, 9]

```
I have read .swarm/HANDOFF.md and .swarm/lexicon.md. Code words, defined back:
- swarm: <one line>
- department: <one line>
- proof: <one line>
- PAUSE: <one line>
- <each spell>: <one line>
First department I will carry: <name>
```

The orchestrator (or the outgoing lead) corrects any wrong line before the
newcomer is spawned or promoted.

## Spells (`.swarm/spells.md`) [4]

```
| spell | expands to | defined |
| ----- | ---------- | ------- |
| <word> | <full prompt> | <date> |
```

Offer a spell when the conductor repeats an instruction pattern a second
time. Show the expansion in one line every time a spell is cast.

## Taste notes (`.swarm/taste.md`) [4, 1]

```
| liked | rejected | source |
| ----- | -------- | ------ |
| <what the conductor liked> | <what the conductor turned down> | <wave or date> |
```

Record only repeated or explicit taste calls. Briefs cite the lines that
apply to their department.

## Research verdict [7]

```
VERDICT: YES | NO | NO PUBLIC EVIDENCE
Confidence: <low | medium | high>
Evidence:
- <source>: <what it shows>
Disagreement between disciples: <none | what and why>
Changed since last asked: <no | yes, because of new evidence: ...>
```

Disciples research independently before comparing.

## Blind audition [7]

```
AUDITION: <what is being compared>
Entries: A, B, C (authorship hidden until the verdict)
Verdict: <pick> because <merit, in one line>
Reveal: A = <maker>, B = <maker>, C = <maker>
Promotion: <maker> takes the <department> department (not the whole studio)
```

## Cannot do [5]

```
Cannot <request>: <reason in one line>. Instead: <alternative>.
```
