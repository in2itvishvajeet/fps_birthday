# 💖 Birthday Website

Mobile-first, multi-page birthday surprise. Pure HTML/CSS/JS, so there is nothing to install or build.

## 📁 Folder structure

```
index.html        Home
cake.html         Cake + candles
memories.html     Story / Gallery / Reasons
letter.html       Love letter
games.html        4 games
surprises.html    Will-you, scratch cards, tasks, coupons, bonus
css/style.css     Design (4 themes)
js/config.js      ✏️ EDIT THIS: all your text, letter, quiz, coupons, tasks
images/           ✏️ PUT YOUR PHOTOS HERE
audio/            (optional) music.mp3
```

## 🖼️ Images you need to add (total: 10)

Put all of them in the **`images/`** folder with **exactly** these names.
GitHub is case-sensitive: `Photo1.JPG` will NOT work, use `photo1.jpg`.

| File | Used on which pages | Best photo to use |
|---|---|---|
| `hero.jpg` | **Home** (big round photo), **Cake** (after candles are blown), **Letter** (small round photo on top) | Her best solo photo, face clearly visible |
| `together.jpg` | **Letter** (polaroid at the end), **Surprises** (after she taps "Yes", and the Final Surprise) | A photo of you two together |
| `photo1.jpg` | **Memories → Story** (1st card), **Memories → Gallery**, **Games → Memory Match** | A special memory |
| `photo2.jpg` | **Memories → Story** (2nd card), **Gallery**, **Memory Match** | |
| `photo3.jpg` | **Memories → Story** (3rd card), **Gallery**, **Memory Match** | |
| `photo4.jpg` | **Memories → Story** (4th card), **Gallery**, **Memory Match** | |
| `photo5.jpg` | **Memories → Gallery**, **Memory Match** | |
| `photo6.jpg` | **Memories → Gallery**, **Memory Match** | |
| `photo7.jpg` | **Memories → Gallery** only | |
| `photo8.jpg` | **Memories → Gallery** only | |

Tips:
- Use `.jpg`. Keep each image **under ~400 KB** (resize to about 1200 px wide) so it loads fast on mobile data.
- Portrait photos work best for the gallery (they show as 3:4). The site crops automatically and resizes to any screen.
- Want more or fewer photos? Edit `images.gallery` and `timeline` in `js/config.js`.
- If a photo is missing, a pink placeholder with the file name shows instead (the site never breaks). Set `showPlaceholderHints: false` in `config.js` before sending the link, in case a photo is still missing.

## ✏️ What to edit (in `js/config.js`)

1. `herName`, `yourName`
2. **`letter.paragraphs`**: write your love letter here ✍️
3. `timeline` (your story), `reasons`, `quiz` (questions about you two), `coupons`, `tasks`, `finalSurprise`, `openWhen`
4. `theme`: `"pink"`, `"night"`, `"scrapbook"` or `"rosegold"`. She can also tap the 🎨 button to switch.
5. Music: add `audio/music.mp3`. Without it the 🎵 button simply hides.

Anything with ✏️ in `config.js` is placeholder text that you should replace.

## 🧪 Test on your computer

```
python -m http.server 8000
```
Open http://localhost:8000 (on phone: use your PC's IP on the same Wi-Fi).

## 🚀 Deploy on GitHub Pages (free link)

1. Create a new GitHub repo, upload **everything in this folder** (including `images/`).
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
3. After about a minute your link is `https://<username>.github.io/<repo-name>/`. Send it to her 💌

Tip: make the repo name something non-obvious, and open the link on your own phone first.


## 🎵 Music (2 tracks)
- `audio/birthday.mp3` plays on **Home + Cake** (if missing, a built-in Happy Birthday tune plays).
- `audio/music.mp3` plays on **all other pages**.

## 🔒 Photo lock
`photo8` is locked in Memories → Gallery. Password is set at the top of `js/memories.js` (`LOCK`).

## 🧹 Reset after testing
Open `surprises.html?reset=1` on the device you tested on. It clears coupons and tasks. A reset button also shows on the Coupons tab on localhost or after opening `surprises.html?owner=1` once.
