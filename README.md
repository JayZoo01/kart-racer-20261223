# Peach Neon Grand Prix — Kart Racer

A complete desktop-browser kart racer in plain static files. No build step,
no dependencies, no network requests: open `game/index.html` in Chrome and race.

**8 karts · 4 tracks · 12 items · 3 laps · 3 modes**

## Race

You are Momo in the Peach Rocket, on pole against seven rivals — Bolt, Sora,
Pesto, Vio, Rusty, Minty and Noir — each with their own kart, colours and pace.
Cross the checkered finish first over three laps. Item boxes glow in rows of
three along every circuit; drive through one to draw from twelve items
(Sunburst Boost, Bubble Shield, Pocket Rocket, Peach Peel, Line Magnet,
Sparkle Star, Party Horn, Jam Slick, Tailwind Fan, Tiny Anchor, Swap Ribbon,
Triple Sunburst). Rivals pick up and use items too, leaders draw defensive
toys, and the back of the pack draws rockets, so no lead is ever safe.

## Tracks and modes

- **Peach Bay Circuit** — sunset hairpins by the water
- **Lantern Night Loop** — neon streets and glowing gates
- **Coral Canyon Run** — dusty switchbacks and cactus
- **Mint Meadow GP** — picnic hills and balloon arches

Modes: **Grand Prix** (3 laps), **Sprint** (1 lap, flat out), and
**Turbo Cup** (3 laps, faster karts, item rain).

## Controls

- **WASD / arrow keys** — drive and steer
- **SHIFT** — drift through corners (smoke and slide included)
- **SPACE** — use the item in your slot
- **G** — garage and circuit select (1–4 track, Q/E mode)
- **P** pause · **R** restart · **M** mute · **ENTER** race

Off-road grass and sand drag you down, curbs are free, and the HUD keeps lap,
position, speed, leaderboard, minimap and your item slot on screen at all
times. Engine hum, pickup arpeggios and a podium fanfare are synthesized
live with WebAudio — there are no audio files.

## Layout

- `game/world.js` — four spline circuits, eight racers, twelve items, scenery
- `game/render.js` — canvas-vector art: track, karts, HUD, cover, garage, podium
- `game/main.js` — grid start, drift physics, rival AI, items, lap counting
- `game/audio.js` — tiny WebAudio synth
- `screenshots/` — real renders of the game (`?shot=cover|race|garage|finish`)

MIT licensed. Original names, art and sounds throughout.
