# Speedrun English

**One more run. Then one more word.**

Speedrun English turns learning English into the kind of game you cannot
put down: short runs, a combo that begs not to break, and a personal best
that is always one minute away. Behind the rush, spaced reviews make sure
every word you clear stays cleared.

Meanings, hints and notes are in Vietnamese.

Everything stays on your Mac: no account, and the app itself connects to
the internet only to check for updates. Your words reach only the AI agent
you choose to connect (see [Privacy](#privacy)).

Needs macOS 27 or later on a Mac with Apple silicon.

**[Download the latest version](https://github.com/aslandev2k/speedrun-english-home/releases/latest)**

## What's inside

- **Two games.** Letter Rise: spell each word from a grid of sixteen
  letters, from its meaning or by ear. Hold the Line: an airship drops
  supply crates carrying meanings, and you shoot each one down by typing
  its English word.
- **Runs.** Pick a game, a mode (Learn New, Review, Mixed, or Extra
  practice), a difficulty and Hardcore, look the words over in Preview,
  then play. Each run is scored by its longest combo, against your
  personal best for that game and channel.
- **Your own library.** An AI agent you connect builds your library on
  your Mac. A 30-second typing test and a placement test then find the
  level you start at.
- **Dashboard and Decks.** Your level, today's goals and streak at a
  glance, every deck in one table, and decks of your own.
- **Wrong Words.** Every word you missed, the ones you keep missing on top.
  Report a card that looks wrong and follow it in Reported.
- **Inbox.** Add a word you meet in any app with ⌃⌥A or from the
  right-click menu, and your agent can turn it into a card.
- **Lessons.** Ask your agent for lessons (translate, writing, reading,
  new knowledge, dictation) in the LESSONS tab. The app marks choices and
  dictations the moment you submit; your agent marks typed answers and
  writes notes on the dictation sentences you missed.

## Install

1. Download `Speedrun-English-<version>.dmg` from the
   [latest release](https://github.com/aslandev2k/speedrun-english-home/releases/latest).
2. Open it and drag **Speedrun EN** onto **Applications**.
3. Open Speedrun EN from Applications. The first time, macOS stops it with
   a message that it could not check the app, because Speedrun English is
   not notarized by Apple. Click **Done** (not Move to Trash).
4. Open **System Settings > Privacy & Security**, scroll down to the
   message about Speedrun EN, and click **Open Anyway**. Confirm with your
   password or Touch ID, then click **Open**.

You only do this once. A new version may ask once more.

If you prefer, `Speedrun-English-<version>.zip` holds the same app. To
check a download, compare it with `SHA256SUMS.txt` in the release:

```sh
shasum -a 256 -c SHA256SUMS.txt
```

## Permissions

Speedrun English asks only when a feature needs it:

- **Accessibility**, for the Inbox shortcut, so it can read the text you
  selected in another app. Each new version may ask for it again, since
  the app is signed anew with every version; the Inbox shows NEEDS
  PERMISSION until it is given.
- **Notifications**, so you know when a lesson or its feedback is ready
  while the app is in the background.

## Updates

Speedrun English checks for a new version once a day, the first time you
open it, then downloads it, verifies its signature, replaces the old
version, and relaunches. It never relaunches during a run: the update
waits until the run ends. Updates never touch your words, decks, history
or settings.

MENU > About (Command-I) shows the version you use, what is new in it, and
Check for Updates.

## Privacy

Your words, decks, answers and history live in a folder on your Mac. The
app sends none of it anywhere: it goes online only to check for updates.

An AI agent you connect works through a small helper inside the app. The
helper can read your library and suggest changes; nothing changes until
the app has checked a suggestion and applied it. When your agent asks
it to, the helper looks words up on English Wiktionary, one page at a
time. What your agent does with what it reads is up to the agent you
choose.

## This repository

This repository serves Speedrun English's downloads and its update feed:

- `appcast.xml` is the feed the app reads, at
  https://aslandev2k.github.io/speedrun-english-home/appcast.xml. Each
  entry is signed with the app's own update key.
- `notes/<version>.html` are the release notes of each version.
- Each release holds the disk image, a zip of the same app, and
  `SHA256SUMS.txt`.
