# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday spoken Israeli Hebrew.
- **Phrases** (`app/course.js`): `en` is the meaning in Spanish, `th` the Hebrew with vowel points, `rom` the
  pronunciation guide, one word per Hebrew word.
- **Gender:** `{m|f}` changes with who speaks ({רוֹצֶה|רוֹצָה}, estoy {cansado|cansada}), `{>m|f}` with the person
  they talk to ({>אַתָּה|אַתְּ}). Use both everywhere they are needed, the same way in `th` and `rom`.
- **The pronunciation guide** uses Spanish letters: j for ח and כ, h for ה, sh, z, ts, v, and gu before e and i.
  The stressed vowel takes an accent.
- **Check your work:** `node tools/check_course.js` catches duplicates, gender marks that don't match and words
  without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
