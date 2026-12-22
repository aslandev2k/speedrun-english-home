<p align="center">
  <img src="assets/icon.png" width="96" alt="">
</p>

<h1 align="center">Speedrun English</h1>

<p align="center">
  <b>Learn English words by shooting them down.</b><br>
  A free Mac typing game for Vietnamese speakers, with spaced repetition behind it.
</p>

<p align="center">
  <a href="https://github.com/aslandev2k/speedrun-english-home/releases/latest"><b>Download for Mac</b></a>
  &nbsp;·&nbsp;
  <a href="https://aslandev2k.github.io/speedrun-english-home/">Website</a>
  &nbsp;·&nbsp;
  <a href="#install">How to install</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/aslandev2k/speedrun-english-home/releases">What's new</a>
</p>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/hold-the-line-still.webp">
  <img src="assets/hold-the-line.webp" alt="Hold the Line being played: typing customer, weather, and deadline blows up crates marked with their Vietnamese meanings">
</picture>

You see the meaning. You type the English word. You try not to break your
combo. A run of 20 words lasts about one to three minutes, and each word
comes back when you are about to forget it.

**Before you download, you need:**

- macOS 27 or later on a Mac with Apple silicon.
- To read Vietnamese: every meaning, hint, and note is in Vietnamese.
- An AI agent that supports MCP servers. The app comes with no words, and
  your agent [builds your library](#your-first-launch).

## Why play this instead of flipping flashcards?

- **You produce the word.** Picking one answer out of four lets you guess.
  Here you type the whole word from memory.
- **"Learned" has to be earned.** You type a word right three times in a
  row, with other words in between, and answers with a hint do not count.
  Mastered takes three more reviews on three different days, the last at
  least a week after you learned it.
- **Reviews schedule themselves.** [FSRS](https://docs.ankiweb.net/deck-options.html#fsrs),
  the scheduler that Anki also offers, picks the day each word returns.
- **It is hard to stop.** The score is your longest combo, against your own
  record. There are no coins, ads, or leaderboards.
- **It is private.** There is no account, and your words, answers, and
  history stay on your Mac.

## The games

**Hold the Line** (above). An airship drops crates carrying Vietnamese
meanings. Type the English word to shoot each one down. Every crate that
lands charges the enemy's weapon, and several fall at once.

**Letter Rise.** Spell the word from a grid of sixteen letters before the
time bank runs dry, from its meaning or by ear alone.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/letter-rise-still.webp">
  <img src="assets/letter-rise.webp" alt="Letter Rise being played: discuss, attend, and invite are spelled from a grid of sixteen letters">
</picture>

Both have four difficulties, and a Hardcore option that ends the run when
your lives run out.

## What else it does

| | |
| --- | --- |
| ![Results: a new personal best of 24 in a row, with every mistake marked](assets/results.webp) | **See what you missed.** Results shows your record and every wrong word, letter by letter. Press R to play again, or M to practice only the misses. |
| ![The typing drill with the word latency half typed](assets/drill.webp) | **Warm up first.** The typing drill repeats the words of your next run as often as you like. Hide the letters or the meaning to test yourself. |
| ![The Dashboard with a goal deck, a streak, and the next suggestion](assets/dashboard.webp) | **Know what to play next.** The Dashboard shows your level, streak, and decks, and suggests the next run. Smart decks collect the words you often miss or keep confusing. |
| ![A translation lesson corrected, with notes in Vietnamese](assets/lesson-feedback.webp) | **Go past single words.** Ask your agent for lessons: translation, writing, reading, new knowledge, or dictation. It explains your mistakes in Vietnamese. |

Pictures show sample data.

## Install

1. Download `Speedrun-English-<version>.dmg` from the
   [latest release](https://github.com/aslandev2k/speedrun-english-home/releases/latest).
2. Open it and drag **Speedrun EN** onto **Applications**.
3. Open Speedrun EN from Applications. The first time, macOS says it could
   not check the app, because Speedrun English is not notarized by Apple.
   Click **Done** (not Move to Trash).
4. Open **System Settings > Privacy & Security**, scroll down to the
   message about Speedrun EN, and click **Open Anyway**. Confirm with your
   password or Touch ID, then click **Open**.

You only do this once. A new version may ask once more.

`Speedrun-English-<version>.zip` holds the same app. To check your
download, keep both files and `SHA256SUMS.txt` from the release in one
folder and run:

```sh
shasum -a 256 -c SHA256SUMS.txt
```

## Your first launch

1. The app gives you a setup to paste into your agent's MCP settings, and
   a prompt to send.
2. Your agent writes 200 cards, 40 for each level from A1 to C1, and you
   watch the levels fill up. This takes a while. You can close the app and
   come back: nothing is lost.
3. A 30-second typing test and a placement test find the level you start at.

After that, ask for any deck you need, such as IT terms or interview
English. Each card has the word, its Vietnamese meaning, US pronunciation,
audio, and an example sentence in both languages.

## Questions

**Is it really free?** Yes. There is no account and nothing to buy in the
app. The AI agent is your own, with its own plan and limits.

**Does it work offline?** Yes, once your library is built. New cards and
lessons need your agent.

**How does it update?** The app checks once a day, the first time you open
it, then downloads the new version, verifies its signature, and relaunches.
It never does so during a run, and never touches your words, decks,
history, or settings. To check at once, open MENU > About (Command-I) and
choose Check for Updates.

**What permissions does it ask for?** One, and only when a lesson needs it:
Notifications, so you know when a lesson or its feedback is ready.

**What leaves my Mac?** The app goes online only to check for updates. Your
agent works through a small helper inside the app: it can read your library
and suggest changes, and nothing changes until the app has checked them.
When your agent asks, the helper looks words up on English Wiktionary, one
page at a time. What your agent does with what it reads is up to the agent
you choose.

**How do I remove it?** Move Speedrun EN to the Trash. To delete your data
too, remove `~/Library/Application Support/Speedrun English`.

**Found a bug, or have an idea?** Open an
[issue](https://github.com/aslandev2k/speedrun-english-home/issues). If you
like the game, a star helps other learners find it.

## About this repository

It holds the downloads, the website, and the update feed, not the source
code. The app reads `appcast.xml`, where each version is signed with the
app's own update key, and `notes/` holds the release notes.
