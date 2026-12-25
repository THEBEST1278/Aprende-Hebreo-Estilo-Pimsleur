// De dónde vienen las palabras.
//   ETYMOLOGY: se ve al tocar una palabra en el texto que se ilumina (subrayado punteado). en: lo que quiere
//   decir entera; parts: sus piezas [hebreo, guía, significado]; note: opcional, la historia detrás.
//   ROOTS: Palabras › Familias. El hebreo arma sus palabras sobre raíces de tres consonantes.
// Un hablante nativo debe revisar cada entrada (docs/REVIEW.md).
window.ETYMOLOGY = {
  'בְּבַקָּשָׁה': { en: 'por favor; de nada', parts: [['בְּ', 'be', 'en, con'], ['בַּקָּשָׁה', 'bakashá', 'una petición']], note: 'Con una petición. La raíz ב־ק־שׁ (pedir, buscar) también da לְבַקֵּשׁ, pedir.' },
  'לְהִתְרָאוֹת': { en: 'adiós, nos vemos', parts: [['לְ', 'le', 'a, para'], ['הִתְרָאוֹת', 'hitraót', 'verse el uno al otro']], note: 'De la raíz ר־א־ה, ver: la misma de רוֹאֶה, él ve.' },
  'מִמֶּקְסִיקוֹ': { en: 'de México', parts: [['מִ', 'mi', 'de'], ['מֶקְסִיקוֹ', 'méksiko', 'México']] },
  'בְּעִבְרִית': { en: 'en hebreo', parts: [['בְּ', 'be', 'en'], ['עִבְרִית', 'ivrít', 'hebreo']] },
};

// Las raíces: la mayoría de las palabras hebreas se arman sobre tres letras que llevan el significado. La
// tarjeta de una palabra muestra su raíz y su familia; Palabras › Familias las muestra todas.
//   { root, en: el significado, note (opcional), words: [[hebreo, guía, significado], ...] }
window.ROOTS = [
  { root: 'שׁ־ל־ם', en: 'entero, completo, paz', words: [['שָׁלוֹם', 'shalóm', 'hola; paz'], ['שְׁלוֹמְךָ', 'shlomjá', 'tu bienestar (a un hombre)'], ['שְׁלֵמָה', 'shlemá', 'completa'], ['לְשַׁלֵּם', 'leshalém', 'pagar: dejar entero']] },
  { root: 'ד־ב־ר', en: 'hablar', words: [['מְדַבֵּר', 'medabér', 'habla'], ['תְּדַבֵּר', 'tedabér', '¡habla! (a un hombre)'], ['נְדַבֵּר', 'nedabér', 'hablaremos'], ['דָּבָר', 'davár', 'una cosa, una palabra']] },
  { root: 'ל־מ־ד', en: 'aprender', words: [['לוֹמֵד', 'loméd', 'aprende, está aprendiendo'], ['לוֹמֶדֶת', 'lomédet', 'aprende (una mujer)'], ['תַּלְמִיד', 'talmíd', 'un alumno'], ['לְלַמֵּד', 'lelaméd', 'enseñar']] },
  { root: 'ע־ב־ד', en: 'trabajo', words: [['עוֹבֵד', 'ovéd', 'trabaja'], ['עוֹבֶדֶת', 'ovédet', 'trabaja (una mujer)'], ['הָעֲבוֹדָה', 'haavodá', 'el trabajo']] },
  { root: 'י־ד־ע', en: 'saber', words: [['יוֹדֵעַ', 'yodéa', 'sabe'], ['יוֹדַעַת', 'yodáat', 'sabe (una mujer)'], ['הוֹדָעָה', 'hodaá', 'un mensaje: algo que se da a saber']] },
  { root: 'ב־ר־ך', en: 'bendición', words: [['בָּרוּךְ', 'barúj', 'bendito'], ['בְּרוּכִים', 'brujím', 'benditos, como en bienvenidos'], ['יְבָרֵךְ', 'yevaréj', 'bendecirá'], ['בְּרָכָה', 'brajá', 'una bendición']] },
  { root: 'ח־שׁ־ב', en: 'pensar, contar', words: [['חוֹשֵׁב', 'joshév', 'piensa'], ['חֶשְׁבּוֹן', 'jeshbón', 'la cuenta: lo que se contó'], ['חָשׁוּב', 'jashúv', 'importante: que vale la pena pensarlo']] },
  { root: 'שׁ־מ־ע', en: 'oír', words: [['שׁוֹמֵעַ', 'shoméa', 'oye'], ['לִשְׁמוֹעַ', 'lishmóa', 'oír'], ['נִשְׁמָע', 'nishmá', 'se oye, como en ¿qué tal?']] },
  { root: 'ר־א־ה', en: 'ver', words: [['לְהִתְרָאוֹת', 'lehitraót', 'adiós: hasta volver a vernos'], ['נִתְרָאֶה', 'nitraé', 'nos veremos'], ['רוֹאֶה', 'roé', 've']] },
  { root: 'ק־ר־א', en: 'llamar, leer', words: [['קוֹרְאִים', 'korím', 'llaman; leen'], ['לִקְרוֹא', 'likró', 'leer; llamar']] },
  { root: 'ע־ז־ר', en: 'ayudar', words: [['עֶזְרָה', 'ezrá', 'ayuda'], ['לַעֲזוֹר', 'laazór', 'ayudar'], ['אֶעֱזוֹר', 'eezór', 'ayudaré']] },
  { root: 'נ־ס־ע', en: 'viajar (en autobús, coche, tren)', words: [['נוֹסֵעַ', 'noséa', 'viaja, va'], ['לִנְסוֹעַ', 'linsóa', 'viajar, ir'], ['נְסִיעָה', 'nesiá', 'un viaje']] },
  { root: 'פ־ת־ח', en: 'abrir', words: [['פָּתוּחַ', 'patúaj', 'abierto'], ['נִפְתָּח', 'niftáj', 'abre'], ['הַמַּפְתֵּחַ', 'hamaftéaj', 'la llave: lo que abre']] },
  { root: 'ס־ג־ר', en: 'cerrar', words: [['סָגוּר', 'sagúr', 'cerrado'], ['נִסְגָּר', 'nisgár', 'cierra']] },
  { root: 'א־ה־ב', en: 'amor', words: [['אוֹהֵב', 'ohév', 'ama, le gusta'], ['אוֹהֶבֶת', 'ohévet', 'ama (una mujer)'], ['אַהֲבָה', 'ahavá', 'amor']] },
  { root: 'שׂ־מ־ח', en: 'alegría', words: [['שָׂמֵחַ', 'saméaj', 'feliz'], ['שְׂמֵחָה', 'smejá', 'feliz (una mujer)'], ['בְּשִׂמְחָה', 'besimjá', 'con gusto: con alegría'], ['שִׂמְחָה', 'simjá', 'alegría; una celebración']] },
  { root: 'ט־י־ל', en: 'pasear, paseos', words: [['לְטַיֵּל', 'letayél', 'viajar, salir a caminar'], ['טִיּוּל', 'tiyúl', 'un paseo, una excursión']] },
  { root: 'פ־ל־ל', en: 'oración', words: [['לְהִתְפַּלֵּל', 'lehitpalél', 'orar'], ['מִתְפַּלֵּל', 'mitpalél', 'ora'], ['תְּפִילָּה', 'tfilá', 'una oración']] },
  { root: 'ז־מ־ן', en: 'tiempo, invitar', words: [['זְמַן', 'zman', 'tiempo'], ['הַזְמָנָה', 'hazmaná', 'una reservación; una invitación'], ['מוּזְמָנִים', 'muzmaním', 'invitados'], ['תַּזְמִין', 'tazmín', 'pide, llama (a un hombre)']] },
  { root: 'ב־ק־שׁ', en: 'pedir', words: [['בְּבַקָּשָׁה', 'bevakashá', 'por favor: con una petición'], ['לְבַקֵּשׁ', 'levakésh', 'pedir']] },
  { root: 'ב־ו־א', en: 'venir', words: [['בּוֹא', 'bo', '¡ven! (a un hombre)'], ['הַבָּא', 'habá', 'el próximo: el que viene'], ['הַבָּאִים', 'habaím', 'los que vienen']] },
  { root: 'ג־ד־ל', en: 'grande, crecer', words: [['גָּדוֹל', 'gadól', 'grande'], ['גְּדוֹלָה', 'gdolá', 'grande (forma femenina)'], ['לִגְדּוֹל', 'ligdól', 'crecer']] },
  { root: 'ר־ג־שׁ', en: 'sentir', words: [['מַרְגִּישׁ', 'marguísh', 'siente'], ['מִתְרַגֵּשׁ', 'mitraguésh', 'se emociona'], ['רֶגֶשׁ', 'réguesh', 'un sentimiento']] },
  { root: 'ע־שׂ־ה', en: 'hacer', words: [['עוֹשֶׂה', 'osé', 'hace'], ['לַעֲשׂוֹת', 'laasót', 'hacer']] },
  { root: 'ס־כ־ם', en: 'sumar, estar de acuerdo', words: [['מַסְכִּים', 'maskím', 'está de acuerdo'], ['סְכוּם', 'skum', 'una suma']] },
  { root: 'ט־ע־ם', en: 'sabor', words: [['טָעִים', 'taím', 'rico'], ['טַעַם', 'táam', 'un sabor']] },
  { root: 'כ־ת־ב', en: 'escribir', note: 'Una de las raíces más útiles que hay.', words: [['כּוֹתֵב', 'kotév', 'escribe'], ['מִכְתָּב', 'mijtáv', 'una carta'], ['כְּתוֹבֶת', 'któvet', 'una dirección']] },
];
