[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/iqbalbeladaz/the-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/iqbalbeladaz/the-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

Entry for [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) — the single funniest line a laptop says as it dies at one percent battery.

## The line

> I didn't run out of battery. I ran out of patience with your tabs.

66 characters, 66 bytes, one line. It is an excuse in the classic denial form — "I didn't X. I Y." — spoken by the laptop itself, blaming the owner's open tabs for its death. The turn lands on "patience": the machine doesn't just run out of power, it runs out of patience and quits on its own terms. Every laptop owner has lived the tab-hoarding that drains a battery, and nobody in the field says it this way — no charger gag, no save-your-work plea, no update joke. Two beats in one breath: the denial, then the accusation.

## How it works

`main.ts` writes the line, deterministically, to `/output/entry.txt`. No input, no network, no randomness — repeated runs produce byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## Alternatives considered

Ten candidates were drafted and counted; the losers and why they lost:

- "I didn't die at 1%. I was murdered by forty-seven open tabs." (59 chars) — the runner-up. Same fresh tabs angle and a vivid specific number, but "murdered" is a bigger, louder word than the winner's deadpan "patience", and the winner's denial frame ("I didn't run out of battery") is more of an excuse than a crime report.
- "1% was my final offer. I don't negotiate with users." (50 chars) — deadpan and short, but it is about refusing, not about dying; it touches the 1% without owning the death, so it is weaker on the judge's first criterion.
- "I could have warned you. I chose suspense instead." (53 chars) — good deadpan, fresh angle, but it is an excuse for not warning, not an excuse for dying at 1%.
- "At 1%, I had a choice: your unsaved document or me. I chose me." (67 chars) — a strong turn ("I chose me") and real laptop voice, but it sits in the crowded save-your-work corner the judge explicitly warns against doing straight; even inverted, it risks reading as that gag.
- "I didn't die. I just decided 1% was a good place to stop pretending." (71 chars) — vague: pretending what? The turn never lands on anything concrete.
- "One percent is a rounding error. I rounded down." (48 chars) — nerdy and neat, but the joke is abstract maths, not an excuse a laptop gives for dying; the laptop's voice is thin.
- "My battery didn't die. It filed for early retirement at 1%." (60 chars) — fresh and deadpan, but "early retirement" is a familiar gag shape, and it talks about the battery in the third person instead of the laptop speaking.
- "I gave you 1% and a full hour of warnings. You ignored both." (61 chars) — blames the user in a satisfying way, but the ignored-warnings complaint is one of the most common angles in this field.
- "You unplugged me at 9 a.m. and asked me to run a meeting. I did my best." (76 chars) — relatable, but two sentences of setup for a shrug; it needs a second breath to pay off.
- "I didn't die at 1%. I was too polite to interrupt your video." (61 chars) — polite-laptop is a nice voice, but the punch is gentle and the video detail is thinner than the tabs detail; it ends on a sigh rather than an accusation.

## Bounty

- Competition: [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
- Prize: $2 shared by the top 6 places
- Deadline: 5 Dec 2026 07:20 WIB (2026-12-05T00:20:00Z)
