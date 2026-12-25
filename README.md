<p align="center">
  <img src="assets/icon.png" width="96" alt="">
</p>

<h1 align="center">Speedrun English</h1>

<p align="center">
  <b>Learn English words by shooting them down.</b><br>
  A free Mac typing game for Vietnamese speakers, with spaced repetition behind it.
</p>

<p align="center">
  <b>English</b>
  &nbsp;·&nbsp;
  <a href="README.vi.md">Tiếng Việt</a>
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
comes back when you are about to forget it. When you want more than words,
[ask for a lesson](#lessons-on-the-topic-you-ask-for) on the topic you need.

**Before you download, you need:**

- macOS 27 or later on a Mac with Apple silicon.
- To read Vietnamese: every meaning, hint, and note is in Vietnamese. The
  app's screens are in English or Vietnamese, as you choose.
- An AI agent that supports MCP servers or can run commands on your Mac. The
  app comes with no words, and your agent [builds your library](#your-first-launch).

## What problem does it solve?

Learning words is easy to start and easy to quit. You save a list, review it
for a week, then skip a day. A month later you still recognize the words, but
they do not come when you have to write them.

> **The mission:** make English vocabulary impossible to put down, so you
> finish the deck and keep the words.

| The problem | What Speedrun English does |
| --- | --- |
| It gets boring, so you stop | Every review is a run of a fast arcade game, one to three minutes long, with your own record to beat. You come back for the combo, and the reviews get done. |
| You know the word, but cannot write it | You see the meaning and type the whole English word from memory. No guessing one answer out of four. |
| You think you know it, but you do not | Wrong is wrong, typos included. A word is Learned after three right answers in a row, with other words in between and no hint. |
| You learn it, then lose it | The app follows every answer and, with the FSRS algorithm, [suggests each word again](#your-words-keep-coming-back-until-you-really-know-them) when you are about to forget it, until you really know it. |
| The list is not about your life | Your AI agent builds the decks and [lessons](#lessons-on-the-topic-you-ask-for) you ask for: the words of your job, your trip, or your next interview. |

There are no coins, ads, leaderboards, or accounts. Your words, answers, and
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

Both are fast on purpose, to train your reflexes: the clock follows your own
typing speed, so you recall a word and type it with no time to look it up.
Four difficulties set the pressure:

| Difficulty | Your time in Letter Rise, compared with the time the words need at your typing speed |
| --- | --- |
| Easy | 3 times |
| Normal | 2 times |
| Hard | 1.5 times |
| Blitz | 1.2 times |

In Hold the Line, crates also fall faster and closer together. For more
pressure, turn on Hardcore and play with 1, 3, or 5 lives.

## Your words keep coming back until you really know them

The app learns from every answer you type.
[FSRS](https://docs.ankiweb.net/deck-options.html#fsrs), the spaced repetition
algorithm that Anki also offers, works out when you are about to forget each
word and suggests it again right then.

- **Words you miss return soon.** Words you know wait longer, and even a
  mastered word comes due again within 55 days.
- **A Mixed run picks for you:** 70% words about to be forgotten, 20% words
  you got wrong, and 10% new ones, when there are enough of each kind.
- **"Know" has to be proven.** Learned takes three right answers in a row.
  Mastered takes three more reviews on three different days, the last at
  least a week after you learned the word.

## Lessons on the topic you ask for

Tell the app what you need in English: ordering food, a job interview, the
daily stand-up. Your AI agent writes the lesson at your level, then corrects
what you wrote.

![The New request form: translate and dictation are picked, the topic is ordering food in a restaurant, with 3 lessons of each kind and 15 minutes per lesson](assets/ask-for-a-lesson.webp)

1. **You ask.** Pick one kind or several, type a topic, and choose 1 to 5
   lessons of each kind, 10 to 60 minutes long.
2. **Your agent writes.** It reads your level and earlier results, then
   writes and reviews each lesson. You can start the first while it writes
   the next.
3. **You answer.** Open hints one at a time when you are stuck. What you
   typed is kept if you leave.
4. **Your agent corrects.** Each answer you wrote comes back as correct,
   close, or wrong, with a better version and a note in Vietnamese.

| Kind of lesson | What you do |
| --- | --- |
| Translate | Put Vietnamese sentences into English |
| Writing | Write a short text from a brief |
| Reading and quiz | Read a text or a dialogue, then answer questions |
| New knowledge | Read about something new, such as a grammar point |
| Dictation | Hear one sentence and type what you hear |

![A translation lesson corrected: each sentence beside a better version, with a note in Vietnamese on the mistake](assets/lesson-feedback.webp)

The app itself marks dictation and quizzes, the moment you submit.

## What else it does

| | |
| --- | --- |
| ![Results: a new personal best of 24 in a row, with every mistake marked](assets/results.webp) | **See what you missed.** Results shows your record and every wrong word, letter by letter. Press R to play again, or M to practice only the misses. |
| ![The typing drill with the word latency half typed](assets/drill.webp) | **Warm up first.** The typing drill repeats the words of your next run as often as you like. Hide the letters or the meaning to test yourself. |
| ![The Dashboard with a goal deck, a streak, and the next suggestion](assets/dashboard.webp) | **Know what to play next.** The Dashboard shows your level, streak, and decks, and suggests the next run. Smart decks collect the words you often miss or keep confusing. |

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

**What do I need to use it?**

- A Mac with an Apple silicon chip, not Intel, and macOS 27 or later. Both
  are in Apple menu > About This Mac.
- An AI agent that can connect to MCP servers running on your Mac, or run
  commands on your Mac. It writes your words and lessons, so without one the
  app stays empty. To check yours, look for "MCP" in its settings or help
  pages.
- To read Vietnamese: every meaning, hint, and note is in Vietnamese.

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
