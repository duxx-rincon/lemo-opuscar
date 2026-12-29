# The Last Lamplighter

Vertical 1080x1920, 30 fps shorts, made entirely in code (three.js in headless Chrome, sound in numpy).

## The look to use: "clean plastic" (v3)

Finished example: `saved/v3-clean-scene-1-APPROVED-LOOK.mp4`; stills: `saved/look-*.jpg`.

- Chunky block people: torso 1 x 1.02 x 0.5, square arms and legs 0.5 wide, small rounded head, no fingers.
- Tiny simple faces: small oval black eyes with a white glint, tiny mouth. Clothes are printed flat on the body.
- Smooth plastic shading, crisp sun shadows, bright saturated colours. No dark outlines, no paint texture, no grain.
- Hair is smooth sculpted clumps. Stiff toy walk, straight arms, big hops.
- Captions: one to three words at a time, neon yellow (#e4ff1f), thick black edge, small pop.
- Colours follow the story: bright, then cold blue when the sun flickers, then warm orange light.
- Characters are original. No Roblox logo, avatars or maps.

## Files

| File | What |
|---|---|
| `src/clean.js` | People (`person`, `lamplighter`, `hammer`), town (`town`), captions, stills |
| `src/clean1.js` | Scene 1: cast, acting, shots, captions, light |
| `audio_c1.py` | Scene 1 sound |
| `src/cast.js` | The townspeople: host, kid, baker, granny, cool guy, farmer, headphones girl, mail carrier |
| `src/clean2.js`, `audio_c2.py` | The opening, "In this world..."; render with `PAGE=clean2` |
| `src/engine.js`, `hero.js`, `world.js`, `shots.js`, `main.js` | v1, painted look |
| `src/blocky.js` | v2, painted blocky look |

## Run

```sh
npm install && pip install numpy scipy && mkdir -p out
SC=1 node render1.mjs at 0.5,3.0,5.5            # test frames in out/test
SC=1.5 node render1.mjs frames 0 180 out/fc1    # full scene; split the range over 4 processes
python3 audio_c1.py                             # out/mix_c1.wav
ffmpeg -framerate 30 -i out/fc1/%04d.jpg -i out/mix_c1.wav -vf "scale=1080:1920:flags=area,format=yuv420p" -c:v libx264 -crf 17 -c:a aac -shortest out/scene-1.mp4
node render-clean.mjs still 3                   # stills 0-3
```

v1: `sh build.sh`. v2: `VAR=blocky node render.mjs frames 0 180 out/fb1` and `audio_b1.py`.

## Joined part 1 (9.7 s)

`PAGE=clean2` frames 0-237, then `PAGE=clean3` frames 126-180 (scene 1 from 4.2 s). The street set (balconies, benches, stall) is `src/street.js`. Sound: `python3 audio_join.py <music file>`; the music is the user's own file and is not in this repository.

Check before sending: `PAGE=clean2 node render1.mjs audit` shows every character from the front, side and back.

## Scene 2 (6 s)

`PAGE=scene2` frames 0-180 (`src/scene2.js`), sound `audio_s2.py`. It follows part 1; `audio_join.py` now mixes both (15.7 s).
- `src/scene3.js`, `scene3.html`, `audio_s3.py`: scene 3, the climb (a clock tower with 900 real steps). Render with `PAGE=scene3`.
- `src/scene4.js`, `scene4.html`, `audio_s4.py`: scene 4, the wind and the breaking steps (steps 806-849 fall). Render with `PAGE=scene4`.
- `src/scene5.js`, `scene5.html`, `audio_s5.py`: scene 5, the hit; light spreads over the sun from the hit point. Render with `PAGE=scene5`. Ends on a white-gold glow that scene 6 should open from.
- `src/scene5b.js`, `scene5b.html`, `audio_s5b.py`: the scene 5 in use (9 s): two hits that fail, then he is confused. `scene5` is the first version; keep it, because its light-spreading ending is reused when the sun finally turns on.
- `src/scene6.js`, `scene6.html`, `audio_s6.py`: the ten thousand lanterns (8.5 s). `audio_join.py` now repeats the music (its loop is 25.557 s) to cover the longer video.
- `src/scene7.js`, `scene7.html`, `audio_s7.py`, `perreo.py`: a hard hit, the lanterns fly into the sun and it turns on, then he dances forward with his hammer (12.6 s). `perreo.py` is an original reggaeton beat that is no longer in the mix.
- `src/scene8.js`, `scene8.html`, `audio_s8.py`: the ending. The city wakes up gold, the kid asks his name, then "he saw..." and we never see what (8 s). The whole video is 65.8 s.
