// Canciones para la pestaña Canción. Letras tradicionales o de la Biblia, de uso libre. El enlace busca la
// canción en YouTube, para oírla cantada.
//   sections: líneas de th (hebreo), rom (guía), en (significado), gloss: pares [español, hebreo] en el orden
//             del español, para que el significado se ilumine palabra por palabra.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'hevenu-shalom',
    title: 'הֵבֵאנוּ שָׁלוֹם עֲלֵיכֶם',
    titleEn: 'Hevenu Shalom Aleichem',
    artist: 'Tradicional',
    source: yt('Hevenu Shalom Aleichem'),
    sourceLabel: 'Escúchala cantada en YouTube',
    video: '',
    about: 'Les trajimos paz: una canción de bienvenida que se canta en reuniones de todo el mundo. La más fácil para empezar.',
    sections: [
      {
        name: 'Canción',
        lines: [
          { th: 'הֵבֵאנוּ שָׁלוֹם עֲלֵיכֶם', rom: 'hevénu shalóm aleijém', en: 'Les trajimos paz',
            gloss: [['Trajimos', 'הֵבֵאנוּ'], ['paz', 'שָׁלוֹם'], ['a ustedes', 'עֲלֵיכֶם']] },
          { th: 'הֵבֵאנוּ שָׁלוֹם, שָׁלוֹם, שָׁלוֹם עֲלֵיכֶם', rom: 'hevénu shalóm, shalóm, shalóm aleijém', en: 'Les trajimos paz, paz, paz a ustedes',
            gloss: [['Trajimos', 'הֵבֵאנוּ'], ['paz, paz, paz', 'שָׁלוֹם'], ['a ustedes', 'עֲלֵיכֶם']] },
        ],
      },
    ],
    words: [
      { id: 'song-hevenu', en: 'trajimos', th: 'הֵבֵאנוּ', rom: 'hevénu' },
      { id: 'song-aleichem', en: 'sobre ustedes, a ustedes', th: 'עֲלֵיכֶם', rom: 'aleijém',
        note: [{ en: 'La misma palabra está en el saludo shalom aleijem, la paz sea con ustedes.' }] },
    ],
  },
  {
    id: 'hine-ma-tov',
    title: 'הִנֵּה מַה טּוֹב',
    titleEn: 'Hine Ma Tov',
    artist: 'Salmo 133:1 · muchas melodías',
    source: yt('Hine Ma Tov'),
    sourceLabel: 'Escúchala cantada en YouTube',
    video: '',
    about: 'Salmo 133:1: ¡qué bueno y qué agradable es que los hermanos vivan juntos! Se canta en reuniones y alrededor de la mesa.',
    sections: [
      {
        name: 'Canción',
        lines: [
          { th: 'הִנֵּה מַה טּוֹב וּמַה נָּעִים', rom: 'hiné ma tov umá naím', en: 'Qué bueno y qué agradable es',
            gloss: [['Qué', ['הִנֵּה', 'מַה']], ['bueno', 'טּוֹב'], ['y qué', 'וּמַה'], ['agradable', 'נָּעִים']] },
          { th: 'שֶׁבֶת אַחִים גַּם יָחַד', rom: 'shévet ajím gam yájad', en: 'que los hermanos estén juntos',
            gloss: [['sentarse, vivir', 'שֶׁבֶת'], ['hermanos', 'אַחִים'], ['juntos', ['גַּם', 'יָחַד']]] },
        ],
      },
    ],
    words: [
      { id: 'song-ma-how', en: 'qué (para alabar: ¡qué bueno!)', th: 'מַה טּוֹב', rom: 'ma tov' },
      { id: 'song-shevet', en: 'sentarse, vivir (poético)', th: 'שֶׁבֶת', rom: 'shévet' },
      { id: 'song-achim', en: 'hermanos; hermanos y hermanas', th: 'אַחִים', rom: 'ajím',
        note: [{ en: 'Un hermano es aj. Ajim también quiere decir hermanos y hermanas, o todo un pueblo.' }] },
      { id: 'song-yachad', en: 'juntos', th: 'יָחַד', rom: 'yájad',
        note: [{ en: 'En el habla de todos los días: beyájad.' }, { th: 'בְּיַחַד' }] },
    ],
  },
  {
    id: 'shalom-chaverim',
    title: 'שָׁלוֹם חֲבֵרִים',
    titleEn: 'Shalom Chaverim',
    artist: 'Tradicional · se canta en canon',
    source: yt('Shalom Chaverim song'),
    sourceLabel: 'Escúchala cantada en YouTube',
    video: '',
    about: 'Adiós, amigos, hasta volver a vernos: un canon, así que un grupo la puede empezar uno tras otro.',
    sections: [
      {
        name: 'Canción',
        lines: [
          { th: 'שָׁלוֹם חֲבֵרִים, שָׁלוֹם חֲבֵרִים', rom: 'shalóm javerím, shalóm javerím', en: 'Adiós, amigos, adiós, amigos',
            gloss: [['Adiós', 'שָׁלוֹם'], ['amigos', 'חֲבֵרִים']] },
          { th: 'שָׁלוֹם, שָׁלוֹם', rom: 'shalóm, shalóm', en: 'Paz, paz',
            gloss: [['Paz, paz', 'שָׁלוֹם']] },
          { th: 'לְהִתְרָאוֹת, לְהִתְרָאוֹת', rom: 'lehitraót, lehitraót', en: 'Hasta volver a vernos, hasta volver a vernos',
            gloss: [['Hasta volver a vernos', 'לְהִתְרָאוֹת']] },
          { th: 'שָׁלוֹם, שָׁלוֹם', rom: 'shalóm, shalóm', en: 'Paz, paz',
            gloss: [['Paz, paz', 'שָׁלוֹם']] },
        ],
      },
    ],
    words: [
      { id: 'song-chaverim', en: 'amigos', th: 'חֲבֵרִים', rom: 'javerím',
        note: [{ en: 'Un amigo es javer. El final im hace el plural.' }] },
    ],
  },
  {
    id: 'hava-nagila',
    title: 'הָבָה נָגִילָה',
    titleEn: 'Hava Nagila',
    artist: 'Melodía tradicional · letra de A. Z. Idelsohn, 1918',
    source: yt('Hava Nagila'),
    sourceLabel: 'Escúchala cantada en YouTube',
    video: '',
    about: 'Vengan, alegrémonos: la canción hebrea más conocida del mundo, que se baila en bodas y fiestas.',
    sections: [
      {
        name: 'Estrofa',
        lines: [
          { th: 'הָבָה נָגִילָה', rom: 'háva naguíla', en: 'Vengan, alegrémonos',
            gloss: [['Vengan', 'הָבָה'], ['alegrémonos', 'נָגִילָה']] },
          { th: 'הָבָה נָגִילָה וְנִשְׂמְחָה', rom: 'háva naguíla venismejá', en: 'Vengan, alegrémonos y gocemos',
            gloss: [['Vengan', 'הָבָה'], ['alegrémonos', 'נָגִילָה'], ['y gocemos', 'וְנִשְׂמְחָה']] },
          { th: 'הָבָה נְרַנְּנָה וְנִשְׂמְחָה', rom: 'háva neranená venismejá', en: 'Vengan, cantemos y gocemos',
            gloss: [['Vengan', 'הָבָה'], ['cantemos', 'נְרַנְּנָה'], ['y gocemos', 'וְנִשְׂמְחָה']] },
        ],
      },
      {
        name: 'Final',
        lines: [
          { th: 'עוּרוּ, עוּרוּ אַחִים', rom: 'úru, úru ajím', en: 'Despierten, despierten, hermanos',
            gloss: [['Despierten, despierten', 'עוּרוּ'], ['hermanos', 'אַחִים']] },
          { th: 'עוּרוּ אַחִים בְּלֵב שָׂמֵחַ', rom: 'úru ajím belév saméaj', en: 'Despierten, hermanos, con el corazón feliz',
            gloss: [['Despierten', 'עוּרוּ'], ['hermanos', 'אַחִים'], ['con el corazón', 'בְּלֵב'], ['feliz', 'שָׂמֵחַ']] },
        ],
      },
    ],
    words: [
      { id: 'song-hava', en: 'vengan, vamos (antiguo)', th: 'הָבָה', rom: 'háva' },
      { id: 'song-nagila', en: 'alegrémonos', th: 'נָגִילָה', rom: 'naguíla' },
      { id: 'song-venismecha', en: 'y gocemos', th: 'וְנִשְׂמְחָה', rom: 'venismejá',
        note: [{ en: 'De la raíz de simjá, alegría, como saméaj, feliz.' }] },
      { id: 'song-neranena', en: 'cantemos (de alegría)', th: 'נְרַנְּנָה', rom: 'neranená' },
      { id: 'song-uru', en: '¡despierten!', th: 'עוּרוּ', rom: 'úru' },
      { id: 'song-belev', en: 'con el corazón, en el corazón', th: 'בְּלֵב', rom: 'belév',
        note: [{ en: 'Lev es corazón.' }] },
    ],
  },
  {
    id: 'lo-yisa-goy',
    title: 'לֹא יִשָּׂא גוֹי',
    titleEn: 'Lo Yisa Goy',
    artist: 'Isaías 2:4 · melodía tradicional',
    source: yt('Lo Yisa Goy song'),
    sourceLabel: 'Escúchala cantada en YouTube',
    video: '',
    about: 'Isaías 2:4: no alzará espada nación contra nación, ni se adiestrarán más para la guerra.',
    sections: [
      {
        name: 'Canción',
        lines: [
          { th: 'לֹא יִשָּׂא גוֹי אֶל גּוֹי חֶרֶב', rom: 'lo yisá goy el goy jérev', en: 'No alzará espada nación contra nación',
            gloss: [['Nación', 'גוֹי'], ['no', 'לֹא'], ['alzará', 'יִשָּׂא'], ['espada', 'חֶרֶב'], ['contra', 'אֶל'], ['nación', 'גּוֹי']] },
          { th: 'וְלֹא יִלְמְדוּ עוֹד מִלְחָמָה', rom: 'velo yilmedú od miljamá', en: 'ni aprenderán más la guerra',
            gloss: [['ni', 'וְלֹא'], ['aprenderán', 'יִלְמְדוּ'], ['la guerra', 'מִלְחָמָה'], ['más', 'עוֹד']] },
        ],
      },
    ],
    words: [
      { id: 'song-yisa', en: 'alzará, llevará', th: 'יִשָּׂא', rom: 'yisá' },
      { id: 'song-goy', en: 'una nación, un pueblo', th: 'גוֹי', rom: 'goy',
        note: [{ en: 'En la Biblia, cualquier nación, Israel también.' }] },
      { id: 'song-el', en: 'a, hacia; aquí: contra', th: 'אֶל', rom: 'el' },
      { id: 'song-cherev', en: 'una espada', th: 'חֶרֶב', rom: 'jérev' },
      { id: 'song-yilmedu', en: 'aprenderán', th: 'יִלְמְדוּ', rom: 'yilmedú',
        note: [{ en: 'La misma raíz que lomed, aprender.' }] },
      { id: 'song-milchama', en: 'la guerra', th: 'מִלְחָמָה', rom: 'miljamá' },
    ],
  },
];

// Las palabras de cada canción forman una unidad de Palabras, con repaso espaciado como todo lo demás.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
