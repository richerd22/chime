# The Chime - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    CHIME_REPORT=src/content CHIME_OUT=. STRICT=1 python3 src/build.py
    CHIME_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
Datasets (`*-sounds.json`, `*-startups.json`, `*-melodies.json`, `*-marks.json`) become /sounds/, /startups/, /melodies/ and /marks/, each also published as JSON.
The hub's dinner chime lives in `app.js` (eight bars, four voices, five notes at most) and `style.css` (`.dc`).
