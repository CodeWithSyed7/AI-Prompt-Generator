![AI Prompt Generator](cover.svg)

# AI Prompt Generator

A simple prompt builder by **Syed Eman (CodeWithSyed786)**. Pick a category, write your goal, choose a tone — and get a clear, well-structured prompt you can paste into any AI tool.

## Honest status

This is a **template-based prompt builder**, not an AI model. It does **not** call Gemini or any other AI API, needs no API key, and works fully offline in your browser. Earlier text in this repo claimed a React + Gemini platform that did not exist in the code — that has been corrected. What you see here is exactly what the code does.

## What it does

- **5 categories:** Website, Marketing, Study, Business, Image
- **Your inputs:** goal, audience (optional), tone, extra details (optional)
- **Generates** a structured prompt locally from a template (role + task + audience + tone + numbered points)
- **Answer language** — English, Urdu or Roman Urdu
- **Answer format** — detailed, short, or step-by-step checklist
- **Example chips** — one tap fills the form and generates
- **Copy button** — one tap to copy the prompt
- **Download .txt** and **Clear** buttons, with a live character/word count
- **Save favourites** — stored in your browser's `localStorage` only; nothing is sent anywhere
- Navy/blue design, mobile-friendly

## How to run

No install, no build step:

1. Download or clone this repo.
2. Open **`index.html`** in any browser. That's it.

Or serve it locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

| File | What it is |
|---|---|
| `index.html` | The page (structure) |
| `style.css` | Navy/blue design |
| `script.js` | Templates + generation, copy and favourites logic (simply commented) |
| `cover.svg` | Cover art shown at the top of this README |
| `test.js` | Node tests for `buildPrompt` — run `node test.js` |

## Edit it yourself

Plain HTML, CSS and JavaScript — no frameworks. To change what prompts say, edit the `TEMPLATES` object at the top of `script.js`. To change colours, edit the variables at the top of `style.css`.

---

Made by **Syed Eman** · CodeWithSyed786 · Emanflow Digital
