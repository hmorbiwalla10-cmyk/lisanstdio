# Apni Zabaan - Lisanud Dawat: setup guide (Supabase + Vercel + sign-in)

Apni Zabaan - Lisanud Dawat is the name of the Lisan ud Dawat learning app. Version 4 adds the starting test, the blue design and the Fatimid-style masjid pictures. Version 4.1 adds the cinematic walk through the masjid, and 4.2 adds walks through the home and the bazaar (Home → pick a scene → "Walk through …"). A walk can also be opened directly with a link ending in ?tour=masjid, ?tour=manzil or ?tour=mujtama. Version 4.3 highlights each item with a glowing ring as the walk reaches it, adds a full-screen button to the walks, and ends the opening intro with a 3D bridge: Lisan ud Dawat connects us to Arabic. Version 4.4 takes the Arabic course out of the app, so learners see only Lisan ud Dawat (its lessons are kept in the code and can be switched back on). Version 4.5 renames the app to "Apni Zabaan - Lisanud Dawat", moves the language picker and the section icons (Learn, Practice, Play, League, Quests, Profile) to the top, keeps only the bridge in the opening intro, brings a calm white, deep blue and gold look, and removes the Arabic course completely. **Version 4.6 adds the family games**: Word Hunts (a word search that unlocks when a level is finished) and Zabaan Show, a TV game show for the whole family (see Part 6). **Version 4.6.2** applies the reviewer's corrections: every English word, pronunciation and meaning starts with a capital letter, 19 Lisan ud Dawat spellings and 8 English meanings are corrected, and 76 words show the reviewer's own pictures. The Android app is version 4.6.2 and installs over 4.6.1 (same signing key). Setup is the same as before: if you already deployed v4.5, upload the v4.6 files to the same GitHub repository (replace the old ones) and Vercel redeploys by itself. Nothing changes in Supabase or ElevenLabs, and the recorded voices are kept.

Version 5.0 opens with a realistic film of a Fatimid gate: you walk up to it, the doors open and you go in. It also replaces the three walks with places modelled and rendered in Blender: the masjid, the home and the bazaar. You move through them by scrolling. The pictures are in `public/walks` (and smaller ones in `public/walks-lite`, which old phones and computers get by themselves; a learner can change this in Profile → Picture quality); they load when a learner opens a walk and stay on the phone after that.

This guide takes about 30 minutes. You need a computer, a Gmail account, and the file
`apni-zabaan-v5.0-vercel.zip`.

What each service does:

- **Supabase** is the database. It stores the admin's voice recordings, the sound settings and the list of learners who signed in.
- **Vercel** puts the app on the internet. It also runs the small sign-in server.
- **ITS52 and Google** check who the learner is.
- **ElevenLabs** (new in v3) turns the admin's recordings into a professional voice and makes the AI voice clips.

> **Already set up v2?** Nothing changes in Supabase. Upload the v3 files to the same GitHub repository (replace the old ones), then do **Part 5** below and redeploy.

---

## Part 1: Supabase (the database)

### 1. Create the project
1. Go to **https://supabase.com** and click **Start your project**. Sign in with GitHub or your email.
2. Click **New project**.
   - Name: `lisan-ud-dawat`
   - Database password: click **Generate a password** and save it somewhere safe.
   - Region: choose the one closest to your learners.
   - Plan: **Free** is enough to start.
3. Click **Create new project**, then wait about 2 minutes while it starts.

### 2. Create the tables
1. In the left menu, open **SQL Editor**, then click **New query**.
2. Unzip `apni-zabaan-v5.0-vercel.zip`. Open `apni-zabaan/supabase/setup.sql` in Notepad (or TextEdit), select all of it and copy it.
3. Paste it into the SQL editor and click **Run**. It should say **Success. No rows returned**.

### 3. Make yourself the admin
1. In the left menu, open **Authentication → Users → Add user → Create new user**.
   Enter your email and a password: this is your **Lisan Studio** login. Tick **Auto Confirm User**.
2. Go back to **SQL Editor → New query**, paste the line below with your own email, and click **Run**:
   ```sql
   insert into public.admins (email) values ('your-email@gmail.com');
   ```

### 4. Copy your keys
Open **Project Settings (gear icon) → API** (in newer dashboards: **Project Settings → API Keys** and **Data API**). Copy these three values into a note:

| What | Where it is | Used for |
|---|---|---|
| **Project URL** | looks like `https://abcd1234.supabase.co` | app + server |
| **anon / public key** | a long text starting `eyJ…` (or `sb_publishable_…`) | app + server |
| **service_role / secret key** | click **Reveal**, starts `eyJ…` (or `sb_secret_…`) | server ONLY |

> ⚠️ Never paste the **service_role** key into Lisan Studio or share it. It only goes into Vercel (Part 2).

### 5. Quick test (optional, before Vercel)
Open the app, go to **Lisan Studio** (the small link at the bottom of the sign-in screen, or add `#admin` to the address), and click **Connect Supabase**.
Paste the **Project URL** and the **anon key**, then click **Test and connect**. When it says *Connected*, sign in with the email and password from step 3.

---

## Part 2: Vercel (put the app online)

1. Go to **https://vercel.com** and sign up (with GitHub is easiest).
2. Put the app in a GitHub repository. The easiest way is to create a new empty repository on github.com, click **uploading an existing file**, and drag in everything inside the `apni-zabaan` folder from the zip. (That page takes at most 100 files at a time and version 5.0 has more, so **GitHub Desktop**, https://desktop.github.com, is quicker: create the repository there, copy the files into its folder, then Commit and Push.)
3. In Vercel, click **Add New → Project** and pick that repository. Vercel finds the settings by itself (Vite). Click **Deploy**.
4. When it finishes, you get an address like `https://lisan-ud-dawat.vercel.app`. That is **your site**.

### Add the keys
In Vercel, open **your project → Settings → Environment Variables**. Add each row below, then go to **Deployments → ⋯ → Redeploy**.

| Name | Value |
|---|---|
| `SUPABASE_URL` | the Project URL |
| `SUPABASE_ANON_KEY` | the anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | the service_role key (secret) |
| `SESSION_SECRET` | any long random text, 32+ characters (for example, mash the keyboard) |
| `GOOGLE_CLIENT_ID` | from Part 3 |
| `ITS_CLIENT_ID` | from Part 4 |
| `ITS_CLIENT_SECRET` | from Part 4, only if ITS52 gives you one |
| `ITS_REDIRECT_URI` | `https://<your-site>/api/auth/its/callback` |
| `ELEVENLABS_API_KEY` | from Part 5 (secret) |
| `ELEVENLABS_VOICE_ID` | from Part 5 (optional) |

Once Supabase is in Vercel, Lisan Studio connects by itself, and you don't need the Connect screen.

---

## Part 3: Google sign-in (you can do this today)

1. Go to **https://console.cloud.google.com**, then create a project named `Lisan ud Dawat`.
2. Open **APIs & Services → OAuth consent screen**. Choose **External**, fill in the app name and your email, then save.
3. Open **APIs & Services → Credentials → Create credentials → OAuth client ID**.
   - Type: **Web application**
   - **Authorised JavaScript origins**: `https://<your-site>` (your Vercel address)
4. Copy the **Client ID** (ends in `.apps.googleusercontent.com`) into Vercel as `GOOGLE_CLIENT_ID`, then redeploy.

The "Continue with Google" button now appears on the sign-in screen.

---

## Part 4: ITS52 sign-in (needs ITS52's permission)

Only the ITS52 administrators can allow a new app to use "Sign in with ITS52". Write to them and ask them to **register an OpenID Connect client** with these details:

- App name: Lisan ud Dawat
- Redirect URI: `https://<your-site>/api/auth/its/callback`
- Scopes: `openid profile`, plus the claim that carries the ITS number
- Response mode: `form_post`

They will give you a **client ID** (and maybe a **client secret**). Put them in Vercel as
`ITS_CLIENT_ID` / `ITS_CLIENT_SECRET`, then redeploy. The "Sign in with ITS52" button then appears.
Don't use another app's client ID: it won't work, and it isn't allowed.

---

## Part 5: Professional AI voice (ElevenLabs, new in v3)

This lets you record a word in your own voice and turn it into a clear studio voice that keeps **your pronunciation**. It uses ElevenLabs *speech-to-speech*: the new voice follows your recording sound by sound, it does not read the spelling.

1. Go to **https://elevenlabs.io** and sign in (the account you already used for the AI voice clips is fine). A paid plan is needed for steady use; each conversion costs credits by the length of the audio (a word is about one second).
2. Open **Developers → API keys → Create key**. Give it access to *Speech to Speech*, *Text to Speech* and *Voices (read)*. Copy the key (starts with `sk_`).
3. Optional: open **Voices**, pick the voice you want (one made for Urdu or Hindi sounds best), click **⋯ → Copy voice ID**.
4. In Vercel, add `ELEVENLABS_API_KEY` (and `ELEVENLABS_VOICE_ID` if you copied one), then **Redeploy**.
5. Open `https://<your-site>/#admin` and sign in **with your admin email** (the PIN cannot use the server key). Go to **Sound → Professional AI voice**: it should say *Ready: using the server key*. Click **Choose a voice** and pick one (you can preview each).
6. Record a word in **Voices**. Under the take, click **✨ Make this take a professional voice**. Listen to both, choose **My voice** or **AI voice**, then **Save**. Tick **Always convert new takes** to do it automatically, also in Record mode.

> The key stays on the server: only someone signed in to Lisan Studio with an email in `public.admins` can use it.
> In the single-file app (no server), paste your ElevenLabs key under **Sound → Professional AI voice** instead. It is saved only in that browser.

### AI voice clips for the 253 new words
**Easiest (no computer needed):** at the top of Lisan Studio there is a **✨ Change all studio voices to the professional AI voice** bar: press Start and it shows the progress. The same button, plus one for unrecorded words, is in Sound → Professional AI voice:
- **🗣 Give every unrecorded word a professional voice** makes an AI voice for each word nobody has recorded yet (instead of the computer voice). The pronunciation comes from the spelling, so listen and re-record any word that sounds wrong.
- **✨ Change all studio recordings to the professional voice** re-voices every word you recorded, keeping your pronunciation. Your own recordings are kept, and **↩ Back to my own recordings** puts them back.

Both skip words that are already done, wait and retry when ElevenLabs is busy, and can be stopped and started again. Voices marked 🌙 have an Arabic or South Asian accent and are listed first; American voices are last. More regional voices can be added from the ElevenLabs Voice Library (search Arabic, Urdu or Hindi). Each word costs a few ElevenLabs credits.

**Or, on a computer with Node.js** (makes clips that ship inside the app):

```bash
cd lisan-ud-dawat
npm install
ELEVENLABS_API_KEY=sk_... ELEVENLABS_VOICE_ID=<voice id> npm run ai-voices
```

This writes one MP3 per word into `src/assets/ai-voice/`. Listen to them, then upload the folder to GitHub (Vercel redeploys by itself). Text-to-speech reads the spelling and can get a word wrong; for those words, record them in Lisan Studio and use the professional voice instead.

---

## Part 6: Family games (new in v4.6)

Nothing to install. Open **Play → ✨ Family**.

**Word Hunts.** When a learner finishes a level (Level 1, 2, 3… of any unit), that level's words hide in a word search, written in the Kanz font. The lesson result screen says "Word Hunt unlocked!". Drag across the letters (or tap the first and last letter). Words run right to left, downwards or slanting; *Hard* adds every direction. *Sound only* hides the pictures so you must listen. Each found word is read aloud.

**Zabaan Show (the TV game show).** Open the app on a TV (smart-TV browser, a laptop plugged into the TV, or screen-casting) and press **Host the show**. Four rounds:

1. **Suno! (Hear it)**: the word is spoken; pick its picture. Faster = more points.
2. **Dhoondho! (Word hunt)**: a word-search race.
3. **Bolo! (Say it)**: one player sees a picture and must say the word in Lisan ud Dawat; the answer is played, and the family votes *Nailed it / Close / Not yet*.
4. **Lightning round**: double points, less time.

Then the podium crowns the **Zabaan Sultan**, with awards for Sharpest ears, Eagle eyes and Golden voice.

Two ways to play:

- **One screen** (works everywhere, even offline): add 2–6 players. Each has a buzzer on screen; on a laptop, players press A, L, Z, M, Q, P to buzz and 1–4 to answer.
- **TV + phones** (up to 8 players): the TV shows a QR code and a 4-letter room code. Family members scan it and play on their own phone (no sign-in needed). This uses **Supabase Realtime** in the same Supabase project you already have. Nothing to create: just check in Supabase → **Project Settings → Realtime** that *"Allow public access"* is on (it is on by default). The single-file HTML has no Supabase, so there phones can only join from the same browser; use One screen mode instead.

> The phone link was tested with a stand-in server that speaks the same protocol as Supabase Realtime, not with your live Supabase project. After you deploy, try one game with two phones; if phones stay on "Connecting…", check the Realtime setting above.

## Part 7: Android app (APK, new in v4.6)

`apni-zabaan-v5.0.apk` is the whole app as an Android app. It works offline: lessons, AI voices, Word Hunts and Zabaan Show in *One screen* mode.

**Install it on a phone:**
1. Send the APK to the phone (WhatsApp to yourself, Google Drive, or a USB cable) and tap it.
2. Android asks to allow installing from this source (Chrome, Files or WhatsApp). Tap **Settings → Allow from this source**, go back, and tap **Install**.
3. If Play Protect warns that the app is unknown, tap **More details → Install anyway**. This happens because the app is not from the Play Store.
4. Open **Apni Zabaan**. The first time you use the speaking check, allow the microphone.

**How it differs from the website:**
- There is **no sign-in** in the app: each phone plays as a guest and keeps its progress on that phone. ITS52 and Google sign-in need the website's server, and Google does not allow its sign-in inside apps like this.
- Zabaan Show **TV + phones** mode needs Supabase, which the APK does not have, so use **One screen** in the app. (Phones can still join a show hosted on the website by scanning its QR code.)
- Recordings saved in Lisan Studio on the website do not reach the app; it uses the AI voice clips built into it.

**Making a new APK** (Ubuntu/Debian): `sudo apt install openjdk-17-jdk android-sdk-platform-23 aapt apksigner zipalign dalvik-exchange`, then `npm install && npm run android`. The APK is written to `android/apni-zabaan.apk`. Put `apni-zabaan.keystore` (in `android-signing-key/`, password `apnizabaan`) in the `android/` folder first. Updates must be signed with the same key, or phones will refuse to install them over the old version. Keep that file safe. For the Play Store you would build with Android Studio instead.

## When everything is done

- Learners open your site, sign in with ITS52 or Google, then enter their name and ITS number.
- You open `https://<your-site>/#admin` and sign in with your Supabase admin email:
  - **Voices** and **Sound**: record words and adjust the sound
  - **Learners**: see everyone who signed in, search them, and download a CSV
  - **Sound → Professional AI voice**: pick the voice; then ✨ in the recorder converts your take
- The **League** tab ranks real learners only.

### Updating to a new zip
Version 5.0 has several hundred pictures. The github.com upload page takes at most 100 files at a time, so use **GitHub Desktop** (https://desktop.github.com: copy the new files into the repository folder, then Commit and Push) or the Vercel CLI below.
Vercel's **Redeploy** button builds the *same old code* again. To get a new version you must upload the new files:
- **Deployed from GitHub:** in your GitHub repo, upload the files from the new zip (replace everything, and delete `api/auth/`, `api/push/` and `api/voice/` folders if they are still there). Vercel deploys by itself after the upload.
- **Deployed with the Vercel CLI:** unzip the new zip and run `vercel --prod` inside the `apni-zabaan` folder.

To see which version is live: Apni Zabaan Studio → Sound → **🔎 Check the AI voice set-up**. It shows "App version" and "Server version", and both should say **v5.0**.

### If something goes wrong
| You see | Fix |
|---|---|
| "Sign-in is not set up yet" | No Google or ITS key in Vercel yet, or you didn't redeploy after adding them. |
| Connect says "tables are missing" | Run `setup.sql` again (Part 1, step 2). |
| Learners tab says "Sign in with the admin email" | You entered with the PIN. Sign out and sign in with your email and password. |
| Learners list stays empty | `SUPABASE_SERVICE_ROLE_KEY` is missing in Vercel. |
| "Pick a voice" or no AI voice after recording | Update to the latest v3. It now picks a voice automatically on the first conversion, and you can change it with **Change** next to the ✨ button. |
| "The professional AI voice is not set up yet" | `ELEVENLABS_API_KEY` is missing in Vercel or you didn't redeploy; or you entered with the PIN instead of the admin email. |
| "ElevenLabs: 401" or "402" | The key is wrong, lacks Speech to Speech access, or the account is out of credits. |
| 3D builder shows a blank box | The phone or browser has WebGL switched off. Try Chrome or Safari, or update the browser. |
| Google button missing | `GOOGLE_CLIENT_ID` is missing, or your site isn't in "Authorised JavaScript origins". |
| Deploy fails with "No more than 12 Serverless Functions" | You are deploying an old copy. v3 uses only 5 functions (`api/auth.ts`, `api/push.ts`, `api/voice.ts`, `api/config.ts`, `api/league.ts`); upload the latest v3 zip and make sure the old `api/auth/`, `api/push/` and `api/voice/` folders are gone. |
