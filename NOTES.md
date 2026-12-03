# Notes — One-Line Office Joke Laugh-Off

## The entry (115 characters, 1 line)

My out-of-office now has its own out-of-office; we've auto-replied to each other for six days and just got engaged.

## How it was chosen

Two advisors each wrote 12 drafts, then both ranked the same 12 finalists
(head-to-head, judged like the contest judge: funnier + more specific about
office life wins; recycled printer/Monday/coffee material loses).

- Groq (openai/gpt-oss-120b) ranking: 1. out-of-office engagement (F),
  2. Slack "away" so hard the team drafted my eulogy (I), 3. meeting to
  decide if the meeting could've been an email (C), 4. reply-all patient
  zero (A), 5. "exceed expectations" but not whose (G).
- OpenRouter (baidu/ernie-5.5-flash-preview:free) ranking: 1. out-of-office
  engagement (F), 2. "exceed expectations" (G), 3. Slack eulogy (I),
  4. reply-all patient zero (A), 5. "quick sync" as a unit of time (E).

The winner is the only joke ranked #1 by BOTH advisors. Runners-up: the
Slack-eulogy escalation and the "stranger's ambition" performance review.

## Design

- Deliberately avoids the brief's punished material: no broken printer, no
  Monday, no empty coffee pot, no "you're on mute" (the most recycled
  pandemic relic — both advisors ranked it last).
- The joke is a complete arc, not an observation: setup (auto-reply),
  escalation (its own auto-reply, six days of auto-replies), punchline
  (engaged). Nothing else on the board can plausibly share the premise.
- main.ts embeds the entry, enforces the sealed gate (1–200 characters,
  exactly one line, not blank), writes /output/entry.txt, and self-checks
  the bytes on disk.
