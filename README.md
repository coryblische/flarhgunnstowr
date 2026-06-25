# Flarhgunnstowr

Cinco Identity Generator 2.5 — a browser app inspired by the [Celery Man](https://www.youtube.com/watch?v=MHWBEK8w_YY) sketch from *Tim and Eric Awesome Show, Great Job!*

Talk to the computer. Load gumby-style 3D dance sequences. Kick up the 4d3d3d3.

## Run

```bash
npm install
npm run dev
```

## Commands (text or mic)

| Prompt | Effect |
|--------|--------|
| `Computer, load up Celery Man, please.` | Load Celery Man sequence |
| `Could you kick up the 4d3d3d3?` | Intense dance mode |
| `Add sequence Oyster` | Load Oyster |
| `Give me a printout of Oyster smiling.` | Show printout overlay |
| `Could I see a hat wobble?` | Hat wobble animation |
| `And a flarhgunnstow?` | Flarhgunnstow animation |
| `Do we have any new sequences?` | Offer Tayne beta |

Mic button uses Web Speech API (Chrome/Edge). Computer replies use browser TTS with low pitch — placeholder until custom voice actor audio.

## Stack

- React + Vite + TypeScript
- React Three Fiber (gumby clay dancers)
- Web Speech API (mic + TTS)

## Roadmap

- [ ] Recorded computer voice lines (actor-style, like source sketch)
- [ ] Richer dance choreography per sequence
- [ ] Sequence picker UI (Celery Man / Oyster / Tayne / Cellen)
- [ ] Audio-reactive 4d3d3d3 mode
- [ ] Export dance GIF / printout canvas capture

## Note

Dancers are stylized clay/gumby figures — family-safe parody, not realistic avatars. NSFW requests from the sketch trigger a system error (no actual content).
