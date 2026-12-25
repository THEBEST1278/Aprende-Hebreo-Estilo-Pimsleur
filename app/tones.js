// El hebreo no tiene tonos, y su acento ya está marcado en la guía: esas herramientas del motor quedan
// apagadas. Lo que se usa aquí es SOUNDS, los pares de Escuchar › Sonidos difíciles: palabras que cambian
// por un solo sonido que al oído hispano se le puede escapar; y KINDS, sus nombres.
//   { key, kind, title, words: [[hebreo, guía, significado], ...] }
// Un hablante nativo debe revisar cada par (docs/REVIEW.md).
(function () {
  const SOUNDS = [
    { key: 'ch-h-1', kind: 'throat', title: 'j o h', words: [['חֵן', 'jen', 'encanto, gracia'], ['הֵן', 'hen', 'ellas']] },
    { key: 'ch-h-2', kind: 'throat', title: 'j o h', words: [['חֶבֶל', 'jével', 'cuerda'], ['הֶבֶל', 'hével', 'vanidad, aliento']] },
    { key: 'ch-k-1', kind: 'throat', title: 'j o k', words: [['חוֹל', 'jol', 'arena'], ['קוֹל', 'kol', 'voz']] },
    { key: 'ch-k-2', kind: 'throat', title: 'j o k', words: [['חַם', 'jam', 'caliente'], ['קַם', 'kam', 'se levantó']] },
    { key: 'sh-s-1', kind: 'sibilant', title: 'sh o s', words: [['שָׁם', 'sham', 'allá'], ['סַם', 'sam', 'droga, veneno']] },
    { key: 'sh-s-2', kind: 'sibilant', title: 'sh o s', words: [['שִׁיר', 'shir', 'canción'], ['סִיר', 'sir', 'olla']] },
    { key: 'ts-s', kind: 'sibilant', title: 'ts o s', words: [['צִיר', 'tsir', 'eje; bisagra'], ['סִיר', 'sir', 'olla']] },
    { key: 'z-s-1', kind: 'z', title: 'z o s', words: [['זַר', 'zar', 'extraño, forastero'], ['שַׂר', 'sar', 'ministro']] },
    { key: 'z-s-2', kind: 'z', title: 'z o s', words: [['זוּג', 'zug', 'pareja, par'], ['סוּג', 'sug', 'tipo, clase']] },
    { key: 'b-v', kind: 'bv', title: 'b o v', words: [['סַבָּל', 'sabál', 'cargador'], ['סָבַל', 'savál', 'sufrió']] },
    { key: 'r-l', kind: 'rl', title: 'r o l', words: [['רַק', 'rak', 'solo, solamente'], ['לַק', 'lak', 'esmalte de uñas']] },
    { key: 'a-e', kind: 'vowel', title: 'a o e', words: [['שָׁם', 'sham', 'allá'], ['שֵׁם', 'shem', 'nombre']] },
    { key: 'e-a', kind: 'vowel', title: 'e o a', words: [['כֵּן', 'ken', 'sí'], ['כָּאן', 'kan', 'aquí']] },
    { key: 'o-a', kind: 'vowel', title: 'o o a', words: [['לוֹ', 'lo', 'a él'], ['לָהּ', 'la', 'a ella']] },
    { key: 'a-i', kind: 'vowel', title: 'a o i', words: [['מָה', 'ma', 'qué'], ['מִי', 'mi', 'quién']] },
  ];
  const KINDS = { throat: 'j, h o k', sibilant: 'sh, s o ts', z: 'z o s', bv: 'b o v', rl: 'r o l', vowel: 'Vocales' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // lo que el motor espera de un idioma con tonos o acento, vacío:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
