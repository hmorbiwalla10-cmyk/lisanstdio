# Lisan ud Dawat learning module

A Duolingo-style web app for learning to **speak** Lisan ud Dawat. It is built for beginners who cannot read or write Lisan ud Dawat, so lessons follow three steps: **1. Hear, 2. Understand, 3. Speak**. Learners pick the language they already speak (Gujarati, English or French) and every word is explained in it.

> **Content status: unverified preview.** Scene 3 (Mujtama) comes from `LSD_Gujarati_English_French_MUJTAMA.docx`, which gives each word in Lisan ud Dawat, Gujarati, English and French. The Unicode spelling, Latin pronunciations and emojis were added during prototyping and have **not** been checked. A knowledgeable Lisan ud Dawat speaker must review everything before real learners use it. See "Reviewing content" below.

> **v4.5 (Apni Zabaan - Lisanud Dawat):** the app name is written in English ("Apni Zabaan - Lisanud Dawat", no tagline) and the لسان chip is now the flag and name of the learner's language. The language picker and the section icons (Learn, Practice, Play, League, Quests, Profile) are at the top. The intro is one scene, the bridge. The colours are calm: warm white pages, deep blue panels and gold details, and the app always uses the light look. The Arabic course was removed from the app and the Studio (`src/data/arabic.ts` is gone); Arabic stays only as an interface language for Arabic speakers learning Lisan ud Dawat. The new styles are in `src/v45.css`.

> **v4.6 (family games):** Play → ✨ Family. **Word Hunts**: finishing a level unlocks a word search of its words in the Kanz al Marjaan font (`src/lib/hunt.ts`, `src/components/WordHunt.tsx`). **Zabaan Show**: a TV game show for the family with four rounds (Suno, Dhoondho, Bolo, Lightning), on one screen with buzzers or with phones joining by QR code / room code (`?join=CODE`) over Supabase Realtime broadcast (`src/lib/party.ts`, `src/components/Show.tsx`, `src/components/ShowPlayer.tsx`). Text is in `src/data/family.ts` (English complete; French, Gujarati and Arabic main labels, written by Claude). Styles in `src/v46.css`. The Lisan ud Dawat round names (سنو، ڈھونڈو، بولو، بجلي) and "زبان نا سلطان" were written by Claude and need checking.

> **v5.0 (Blender films):** the intro is a short film: you walk up to a Fatimid gate, its doors open and you go through into the light (`src/assets/film`, played by `src/components/Intro.tsx`). The walks through the masjid, the home and the bazaar are rendered pictures that scrolling moves through (`src/lib/film.ts`, `public/walks`, spotlight positions in `src/data/walks.json`); the old three.js walk scenes are gone. The Blender scenes are Python scripts in `blender/` (`gate.py`, `masjid.py`, `house.py`, `bazaar.py`, `icons.py`); `blender/README.md` says how to render them. Styles in `src/v5.css`. The home page has a two-column layout on computers. New Arabic meanings (`src/data/ar-more.ts`) and the rest of the family game text in French, Gujarati and Arabic (`src/data/family-more.ts`) were written by Claude and need checking.

> **Light mode (v5.0):** `src/lib/power.ts` decides if a device is old or short of memory (or the connection slow). It then gets smaller films, `public/walks-lite` (made by `scripts/walks-lite.py`) and the 3D models in `src/assets/live/lite`, drawn without the heavy effects and only when something moves. A device that turns out to be slow is remembered. Learners can choose in Profile → Picture quality, and `?quality=light` or `?quality=full` in the address forces one for testing. The walks unpack only the pictures around the learner, so memory stays level.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/, host anywhere
```

## What's in it

- **Language picker** on first visit: Gujarati, English, French. The whole interface switches language too (right-to-left layouts are supported for later languages).
- **Scenes, units and levels**: content is grouped by scene. Scene 3, Mujtama, has 8 units (Market, Fruits, Vegetables, Colours, Animals, Ziyarat manners, Sky and seasons, Professions), each split into Level 1, 2, 3 (and 4 for Market) exactly as in "Mujtama level wise.docx". Each level is one lesson, unlocked in order. The 61 words added from that document came without meanings, so their English, French and Gujarati meanings and pronunciations were written by Claude; content-review.csv marks them "meaning by Claude".
- **No reading or typing needed.** Every exercise works by sound and picture: hear a new word and repeat it, hear a word and pick its meaning, see a meaning and pick the right sound, match sounds to meanings, and say a word from memory (record yourself, hear the answer, and compare).
- **Motivation**: XP, daily goal, day streak, in-a-row combo, stars per lesson, confetti and sound effects. Wrong answers come back at the end of the lesson.
- **Practice tab** that drills your weakest words, and a **Words tab** to browse and search the whole vocabulary.
- **Learning aids**: a slow-playback button, a Latin pronunciation under each sound that you can switch off with the "Aa" button, hints that remove a wrong answer, a guidebook for each unit, and a recap of every word at the end of a lesson. The Lisan ud Dawat script is shown on every word by default and can be switched off in the Words tab.
- **Spaced review**: every word has a strength from 0 to 5. Getting it right pushes the next review further out (1, 2, 4, 7, 14 days); a mistake brings it back sooner. Words that are due show up on the home screen and in Practice.
- **Design**: a Fatimid manuscript look. Ivory parchment with a faint eight-pointed-star lattice, gilded keel arches (as on al-Aqmar and al-Azhar) framing each new word, deep emerald panels edged in gold, gold star medallions for lessons and a gold rosette as the guide. Display text is Cormorant Garamond, labels Marcellus, body Jost (Hind Vadodara for Gujarati). Works in light and dark mode.
- **Speaking check**: record yourself saying a word and get a score (0 to 100) for how close it sounds to the reference recording, with both voice shapes drawn side by side. It compares sound patterns (MFCC features aligned with dynamic time warping), runs entirely in the browser, and only works for words that have a recording. Treat the score as a guide, not a judgement.
- **Stories tab**: seven animated scenes (bazaar, fruit stall, farm, seasons, lanterns, ziyarat, street of crafts). Explore by tapping anything to hear its name, then play "Find it": hear a word and tap it in the scene. Scenes are defined in `src/data/stories.ts` and drawn in `src/components/Scenes.tsx`.
- **Games tab**: Quick ears (60 seconds, hear a word and tap its picture, streak bonus) and Sound memory (match sound cards to picture cards in as few moves as possible). Best scores are kept.
- **Works offline and installs like an app** (PWA). After the first visit on the deployed https site, everything is cached; on Android/Chrome an Install button appears, on iPhone use Share, then Add to Home Screen. The service worker is generated at build time by a small plugin in `vite.config.ts`; it is only registered on https production builds.
- **Two courses (until v4.4)**: Lisan ud Dawat and Arabic. *Removed in v4.5: the app now teaches Lisan ud Dawat only.* Lisan ud Dawat and Arabic (101 fully vowelled Modern Standard Arabic words in 12 units, from greetings and numbers to the market and professions). Pick one on the first screen and switch any time from the top-left chip. Each course keeps its own lessons and word strengths; XP, streak, gems and league are shared. The Arabic content was written by Claude and still needs checking by an Arabic teacher (`src/data/arabic.ts`). Arabic words are read by the browser's Arabic voice. Stories reuse the same scenes through each word's `concept` link.
- **Duolingo-style motivation**: 5 hearts (one lost per mistake, one back every 30 minutes or from a practice session, or Relaxed mode with no hearts), gems from lessons, quests, unit chests and leagues, a shop (refill hearts, streak freeze, double XP), a weekly league of 20 with promotion and demotion zones, three daily quests with a chest, nine achievements with three levels each, a streak celebration screen and a profile with a streak calendar, weekly XP chart and settings. The other league players are simulated until there are online accounts (`src/lib/league.ts`).
- Progress is saved in the browser (no account needed yet).

## Version 2: intro, 3D design and Lisan Studio (admin panel)

- **Cinematic intro**: a 3D gold star turns in out of the dark, the arches draw themselves, the name is gilded in, then "Hear, Understand, Speak". About 5.5 s on the first visit, 2.3 s after that, and a tap skips it (`src/components/Intro.tsx`). Add `?nointro` to the address to skip it while testing.
- **3D touches, all in CSS** (no WebGL, so phones stay fast): a solid 3D star on the intro and the onboarding arch (`Star3D.tsx`), an "Up next" card that tilts towards your finger, a Word of the day card that flips (hear it, guess, flip for the meaning), tactile buttons and answer cards that press down, a floating current lesson, screen transitions, and a small vibration on right and wrong answers.
- **Lisan Studio**, the admin panel: open the app with `#admin` at the end of the address (for example `https://your-site/#admin`). The admin picks a word, presses the microphone (or the space bar), says it, listens back, then saves (Enter saves and moves to the next word). Silence is trimmed and loudness evened out automatically, and the take is saved as a WAV every phone can play. The recording replaces the AI or computer voice everywhere in the learner app, including the speaking check. The Sound tab sets voice volume, normal and slow speed and effects volume for every learner.
- **Where recordings are kept**: with no cloud set up, they stay in the browser the admin records in (protected by a PIN set on first use), and a voice pack file moves them to another device. To share them with every learner, create a free Supabase project, run `supabase/setup.sql` in its SQL editor, add the admin user and email as described at the top of that file, then build with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` set (or fill in `src/config.ts`). The admin then signs in with email and password, and learners hear new recordings the next time they open the app.

- **Arabic speakers** can now learn Lisan ud Dawat: pick العربية on the first screen and the whole app switches to Arabic, right to left, with Arabic meanings for every word (`src/data/ar-base.ts`, interface text in `src/data/ui-ar.ts`; written by Claude, to be checked by an Arabic teacher). The Arabic course is hidden for them.
- **Pictures**: every word, unit, quest and achievement now uses high-quality 3D renders (Microsoft Fluent Emoji 3D, MIT licence) bundled with the app, instead of each phone's own flat emoji (`src/components/Pic.tsx`, `src/assets/emoji3d/`). Bottle gourd and sweet lime have their own pictures.
- **No festive images**: the Halloween pumpkin (bottle gourd), Chinese lanterns (story icon and the colours story, now a cloth shop) and Diwali lamps were replaced.

## Version 3: Masjid and Manzil, 3D learning, professional AI voice

- **Two new scenes, before Mujtama**: Scene 1 **Masjid** (parts of the masjid, things in the masjid, worship, prayer times, the seven pillars, the twelve months, the days of the week) from `1-Masjid.xlsx`, and Scene 2 **Manzil** (parts of the house, living room, bedroom, kitchen, bathroom, around the house) from `2-Manzil.docx`. Scene 3 **Mujtama** gets the missing words from `3-Mujtama.docx` and six new units (dry fruits, spices, birds, food grains, meat dishes, our delicacies). 253 new words in all; 394 words in the course. The content lives in `src/data/v3content.ts`, generated from the documents by `gen/words.py` + `gen/gen.py` (Kanz-al-Marjaan text converted to Unicode as before).
- **Meanings**: Manzil came with English, Gujarati and French; Masjid and most new Mujtama words did not, so Claude wrote those meanings and pronunciations. `content-review.csv` marks them "meaning by Claude", and 15 words Claude was unsure about are flagged "yes (Claude unsure)" (for example دريس, أهبة ني مجلس, وشيق ني نماز, تركتي, كلمره, لچكو). Arabic meanings for the new words still fall back to English.
- **Scene picker**: Masjid · Manzil · Mujtama tabs on the Learn screen. Each scene is its own path and unlocks in order inside the scene, so existing learners keep their Mujtama progress.
- **3D learning** (`src/three/`, `src/components/BuildScreen.tsx`): each scene has a 3D model that is built **one part per learned word**: the masjid (sahan, farsh, walls, qibla, mehraab, pillars, arches, roof and dome, minarets, gate, jaali, hauz, wuzu taps, musalla rows, saff, chandeliers, rehaal…), the house (floor, walls, door, windows, roof, stairs, terrace, balcony, veranda, courtyard, then every room and its furniture) and the bazaar (road, lane, bridge, cars, shops for each "… ni dukaan", people, lights, office, factory). New parts drop into place one step at a time the next time the learner opens it, each with its word spoken. Turn it with a finger, tap a part to hear its name, "Look inside" lifts the roof, "See the plan" shows the parts still to build as a blue blueprint (tap one to see which lesson builds it), "Watch it build" replays the whole build, and **Find it** asks for a part by sound. It uses three.js (WebGL), loaded only when the builder opens. The home card shows the finished scene rising from the ground as words are learned.
- **New pictures**: 40 objects with no emoji (mehraab, minaara, jaali, kamaan, takht, rehaal, bakhoor daani, jhoomar, kabaat, sigdi, tawo, loto, golak…) are rendered from the same 3D models (`npm run render-pictures`), and the rest use Fluent 3D emoji like v2.
- **Professional AI voice in Lisan Studio** (`src/admin/AiVoice.tsx`, `src/lib/aivoice.ts`, `api/voice.ts`): after recording a word, **✨ Make this take a professional voice** sends the take to ElevenLabs *speech-to-speech*, which re-voices it in a studio voice while following the admin's own recording, so the pronunciation stays the admin's (text-to-speech would guess it from the spelling). Listen to both, pick **My voice** or **AI voice**, then save. The live studio recording of a word can be converted too, and **Always convert new takes** makes it automatic, including in Record mode. Needs `ELEVENLABS_API_KEY` in Vercel (or an ElevenLabs key pasted in Lisan Studio for the single-file app); see SETUP-GUIDE.md.
- **AI voice clips for the new words**: `npm run ai-voices` makes `src/assets/ai-voice/<id>.mp3` for every word that has none, with ElevenLabs text-to-speech like the v2 clips (needs `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID`). Until then, new words use the computer voice.
- `npm run single-file` writes the one-file app `lisan-ud-dawat-app.html`.

## Learner sign-in (ITS52 or Google) and the learner list

**Sign-in is required.** Right after the intro, a sign-in screen (`src/components/Login.tsx`) asks the learner to sign in, then to give their full name and ITS number before the app opens. There is no guest mode. Their account is shown later under **Profile -> Your account** (with Sign out). Ways to sign in:

- **Sign in with ITS52**: a standard OpenID Connect sign-in. The learner is sent to auth.its52.com and types their ITS ID and password **there**. This app never sees or stores the ITS password. ITS52 sends back a one-time code; the server (`api/auth.ts`) exchanges it, checks the ID token (signature, issuer, audience, expiry, one-time nonce, PKCE), and the ITS number is then marked **verified**.
- **Continue with Google**: the learner signs in with their Gmail, then types their name and 8-digit ITS number. That ITS number is marked **typed in, not verified**, because nobody checked it with ITS52.

Every sign-in is saved in Supabase (tables `learners` and `sign_ins` in `supabase/setup.sql`). Lisan Studio -> **Learners** shows name, Gmail, ITS number (verified or typed), last sign-in and progress (XP, streak, words), with search, ITS52/Google filters and CSV export. Only an admin signed in with email can read it (row-level security). Lisan Studio -> **Connect** takes the Supabase URL and anon key, so the panel can be connected without rebuilding.

**League**: shows only real signed-in learners, ranked by this week's XP (`api/league.ts`; only first names and XP are shared). There are no simulated players; when nobody else has XP yet it says so.

### What you need to set up (once)

1. **Your own ITS52 client.** Ask the ITS52 / auth.its52.com administrators to register this app as an OpenID Connect client. Do not copy another app's client id. Give them:
   - redirect URI: `https://<your-site>/api/auth/its/callback`
   - scopes: `openid profile` (ask which claim carries the ITS number; the app reads `its_id`, `itsid`, `ITS_ID` or `preferred_username`)
   - response mode: `form_post` (or `query`, then set `ITS_RESPONSE_MODE=query`)
   They give you a client id (and maybe a client secret).
2. **Google**: Google Cloud Console -> APIs & Services -> Credentials -> Create OAuth client ID -> Web application. Add `https://<your-site>` under Authorised JavaScript origins.
3. **Supabase**: create a project, run `supabase/setup.sql`, add the admin user and their email in `public.admins`.
4. **Vercel -> Project -> Settings -> Environment Variables**:

| Variable | Value |
|---|---|
| `SESSION_SECRET` | a long random string, 32+ characters |
| `ITS_CLIENT_ID` | from ITS52 |
| `ITS_CLIENT_SECRET` | from ITS52, if they issue one |
| `ITS_REDIRECT_URI` | `https://<your-site>/api/auth/its/callback` |
| `GOOGLE_CLIENT_ID` | the Google web client id |
| `SUPABASE_URL` | `https://xxxx.supabase.co` |
| `SUPABASE_ANON_KEY` | the anon (public) key |
| `SUPABASE_SERVICE_ROLE_KEY` | the service-role key: secret, server only, never in the app |

Then redeploy. Until at least one provider is set up (and in the single-file HTML, which has no server) learners see "Sign-in is not set up yet". The admin can still reach Lisan Studio from the small link at the bottom of that screen (or `#admin`) with the PIN.

## Project layout

```
src/data/languages.ts   base languages + all interface text
src/data/course.ts      scenes, units and words (the content to review)
src/data/audio.ts       which words have a recording
src/lib/exercises.ts    builds each lesson's exercise sequence, answer checking
src/lib/progress.ts     XP, streak and per-word stats (localStorage)
src/lib/audio.ts        pronunciation + sound effects
src/data/arabic.ts      the Arabic course
src/data/ui-extra.ts    interface text for hearts, gems, leagues, quests, profile
src/lib/league.ts       weekly league (simulated players)
src/lib/quests.ts       daily quests
src/lib/achievements.ts achievements
src/data/stories.ts     story scenes and where each word sits in them
src/lib/voicematch.ts   speaking check (voice comparison)
src/admin/Admin.tsx     Lisan Studio, the admin panel (#admin)
src/lib/voicestore.ts   admin recordings + sound settings (cloud or this device)
src/lib/recorder.ts     microphone recording, clean-up, WAV
src/components/Intro.tsx  opening intro
src/v2.css              v2 design layer (3D, motion, tactile buttons)
supabase/setup.sql      cloud tables, storage bucket and admin rules
src/lib/pwa.ts          service worker registration and install prompt
src/components/         Home (path, practice, word list), Lesson, Result,
                        VoiceCheck, Stories + Scenes, Games
public/                 app manifest and icons
scripts/                content-review.csv and audio-recording-list.csv exports
```

## Adding a base language

1. Add an entry to `BASE_LANGUAGES` and a UI string block to `UI` in `src/data/languages.ts`.
2. Add the new code to the `LangCode` type.
3. Add the translation to every word (`t`) and every scene and unit title in `src/data/course.ts`. TypeScript will list every place that is missing it.

## Adding a scene

Add a `Scene` to `SCENES` in `src/data/course.ts` with its units and words. Word ids must be unique across scenes (they name the audio files and key the saved progress); reuse the same constant when a word appears in two units.

## Adding a target language (e.g. Arabic as a course)

`course.ts` exports `LISAN_COURSE` with the `Course` shape. A second course is a second object of the same shape; the app would need a course picker on the home screen.

## Pronunciation audio

Native-speaker recordings always win. Next come placeholder AI voice clips (ElevenLabs, Urdu voice) in `src/assets/ai-voice/<word-id>.mp3`, which are inlined into the build. Words with neither fall back to the browser's computer voice, which reads it as a placeholder: an Urdu or Arabic voice reads the Lisan ud Dawat spelling, otherwise a Hindi, Gujarati or English voice reads the Latin pronunciation. This is only an approximation, so the word card says a real recording is coming.

To add recordings:

1. `npm run recording-list` writes `audio-recording-list.csv`, one row per word with the file name to use (`<word-id>.mp3`, e.g. `paidal.mp3`).
2. Put the clips in `public/audio/`.
3. List them in `src/data/audio.ts`, e.g. `export const RECORDINGS = { paidal: 'paidal.mp3', gaari: 'gaari.mp3' }`.


## Reviewing content

`npm run review-sheet` writes `content-review.csv` with one row per word: the original text as typed in the Kanz-al-Marjaan font, the Unicode conversion, pronunciation, the Gujarati, English and French meanings, and a column for reviewer notes. Flagged words need a second look: `tasleem` (the document's French is "Submission") and `tilaawat` (the document's English is "Lesson").

The source document uses Kanz-al-Marjaan, which spells some letters with doubled characters. The conversion used: ككـ → گ, ثث → پ, ضض → ٹ, حح → چ, رٌ → ڑ, دٌ → ڈ, ظظ → ه (confirmed by rendering بـظظار in Kanz-al-Marjaan, which shows بهار).

## Fonts

Lisan ud Dawat words use **Kanz-al-Marjaan** and headings use **Al-Kanz** (`src/assets/fonts/`, converted to WOFF2 from the Windows fonts supplied for the project). Kanz-al-Marjaan renders both standard Unicode (گ پ ٹ چ ڑ ڈ) and the older doubled-letter typing from the source document, so both look the same. If the font fails to load, Noto Naskh Arabic is used instead.

Kanz-al-Marjaan's font file says "Copyright (c) 2015 by Sh Moiz Sh Zohair bhai. All rights reserved." Get permission from the font's owners before publishing the app publicly.
