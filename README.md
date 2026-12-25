# LinguaTrail Spanish

Short, practical Spanish lessons for English-speaking beginners. It has three units (greetings, ordering at a café, getting around a city) with listening, typing, sentence building, speaking and spaced review.

It is a plain website: no build step, no server and no account. Progress is saved in each visitor's own browser.

## Run it on your computer

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Files

| File | What it holds |
| --- | --- |
| `course.js` | All Spanish words, lessons and exercises. Add units here. Instructions are at the top. |
| `engine.js` | Saved progress, review scheduling and answer checking |
| `app.js` | Screens and buttons |
| `audio.js` | Spanish speech, voice checking and sounds |
| `art.js` | Illustrations and icons |
| `styles.css` | Colors, type and layout |

## Good to know

- Listening uses the Spanish voice on the visitor's device. Without one, listening tasks become reading tasks.
- Voice checking depends on the browser. Where it isn't supported, learners listen, repeat and compare for themselves.
