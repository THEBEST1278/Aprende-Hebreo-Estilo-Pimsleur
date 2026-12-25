// Las letras hebreas y los puntos de vocal, para la pestaña Letras.
//   th      – la letra (o el punto, sobre ◌, que hace de cualquier letra)
//   name    – su nombre en hebreo, dicho por la voz
//   rom     – el nombre en la guía
//   kind    – 'letter', 'final' (la forma del final de una palabra; base: su letra) o 'vowel'
//   sound   – el sonido en la guía, corto: grande en la tarjeta
//   say     – lo que dice el narrador sobre el sonido, comparado con el español
//   example – una palabra que la lleva {th, rom, en}
//   hint    – opcional: algo más que saber
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const L = (th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind: 'letter', sound, say, example, ...more });
  const F = (th, name, rom, sound, say, example, base) => ({ id: 'L:' + th, th, name, rom, kind: 'final', sound, say, example, base });
  const V = (th, name, rom, sound, say, example, note) => ({ id: 'L:' + th, th, name, rom, kind: 'vowel', sound, say, example, note });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'letters-1', title: 'Letras 1 · de álef a he',
        items: [
          L('א', 'אָלֶף', 'álef', 'muda', 'Muda, como nuestra h. Lleva una vocal, y solo se oye la vocal', ex('אִמָּא', 'íma', 'mamá'), { same: 'ע' }),
          L('בּ', 'בֵּית', 'bet', 'b', 'b, como en barco, con los labios bien cerrados. El punto de adentro la hace b', ex('בַּיִת', 'báyit', 'casa')),
          L('ב', 'בֵית', 'vet', 'v', 'v con los dientes de arriba en el labio, como la v inglesa o francesa. Sin el punto es v', ex('חָלָב', 'jaláv', 'leche'), { same: 'ו' }),
          L('ג', 'גִּימֶל', 'guímel', 'g', 'g, siempre la de gato, también antes de e y de i', ex('גָּדוֹל', 'gadól', 'grande')),
          L('ד', 'דָּלֶת', 'dálet', 'd', 'd, como en dedo', ex('דָּג', 'dag', 'pez')),
          L('ה', 'הֵא', 'he', 'h', 'una h suave, puro aire, como la jota del Caribe. Al final de una palabra es muda', ex('הַיּוֹם', 'hayóm', 'hoy')),
        ],
      },
      {
        key: 'letters-2', title: 'Letras 2 · de vav a yud',
        items: [
          L('ו', 'וָו', 'vav', 'v', 'v con los dientes, como vet. También lleva las vocales o y u', ex('וֶרֶד', 'véred', 'rosa'), { same: 'ב' }),
          L('ז', 'זַיִן', 'záyin', 'z', 'una s que zumba, como la z inglesa o la de zoo en francés', ex('זְמַן', 'zman', 'tiempo')),
          L('ח', 'חֵית', 'jet', 'j', 'nuestra jota, la de México o Madrid, raspada al fondo de la garganta', ex('חָלָב', 'jaláv', 'leche'), { same: 'כ' }),
          L('ט', 'טֵית', 'tet', 't', 't, como en taza', ex('טוֹב', 'tov', 'bueno'), { same: 'ת' }),
          L('י', 'יוּד', 'yud', 'y', 'y, como en yo, siempre suave. También lleva la vocal i', ex('יָד', 'yad', 'mano')),
        ],
      },
      {
        key: 'letters-3', title: 'Letras 3 · de kaf a mem',
        items: [
          L('כּ', 'כַּף', 'kaf', 'k', 'k, como en casa. El punto de adentro la hace k', ex('כֶּלֶב', 'kélev', 'perro'), { same: 'ק' }),
          L('כ', 'כַף', 'jaf', 'j', 'nuestra jota, igual que jet. Sin el punto es j', ex('אֹכֶל', 'ójel', 'comida'), { final: 'ך', same: 'ח' }),
          F('ך', 'כַף סוֹפִית', 'jaf sofít', 'j', 'nuestra jota. Así se escribe jaf al final de una palabra', ex('אֵיךְ', 'éij', 'cómo'), 'כ'),
          L('ל', 'לָמֶד', 'lámed', 'l', 'l, como en limón', ex('לֶחֶם', 'léjem', 'pan')),
          L('מ', 'מֵם', 'mem', 'm', 'm, como en mamá', ex('מַיִם', 'máyim', 'agua'), { final: 'ם' }),
          F('ם', 'מֵם סוֹפִית', 'mem sofít', 'm', 'm. Así se escribe mem al final de una palabra', ex('שָׁלוֹם', 'shalóm', 'hola, paz'), 'מ'),
        ],
      },
      {
        key: 'letters-4', title: 'Letras 4 · de nun a fe',
        items: [
          L('נ', 'נוּן', 'nun', 'n', 'n, como en no', ex('נֵר', 'ner', 'vela'), { final: 'ן' }),
          F('ן', 'נוּן סוֹפִית', 'nun sofít', 'n', 'n. Así se escribe nun al final de una palabra', ex('כֵּן', 'ken', 'sí'), 'נ'),
          L('ס', 'סָמֶךְ', 'sámej', 's', 's, como en sol', ex('סֵפֶר', 'séfer', 'libro'), { same: 'שׂ' }),
          L('ע', 'עַיִן', 'áyin', 'muda', 'Muda en el habla de todos los días, como álef. Solo se oye su vocal', ex('עִבְרִית', 'ivrít', 'hebreo'), { same: 'א' }),
          L('פּ', 'פֵּא', 'pe', 'p', 'p, como en pan. El punto de adentro la hace p', ex('פִּיתָה', 'píta', 'pan pita')),
          L('פ', 'פֵא', 'fe', 'f', 'f, como en fuego. Sin el punto es f', ex('אֶפֶס', 'éfes', 'cero'), { final: 'ף' }),
          F('ף', 'פֵא סוֹפִית', 'fe sofít', 'f', 'f. Así se escribe fe al final de una palabra', ex('כֶּסֶף', 'késef', 'dinero'), 'פ'),
        ],
      },
      {
        key: 'letters-5', title: 'Letras 5 · de tsadi a tav',
        items: [
          L('צ', 'צָדִי', 'tsádi', 'ts', 'ts juntas, como en pizza o tse-tse', ex('צִפּוֹר', 'tsipór', 'pájaro'), { final: 'ץ' }),
          F('ץ', 'צָדִי סוֹפִית', 'tsádi sofít', 'ts', 'ts. Así se escribe tsadi al final de una palabra', ex('עֵץ', 'ets', 'árbol'), 'צ'),
          L('ק', 'קוּף', 'kuf', 'k', 'k, como en casa', ex('קָפֶה', 'kafé', 'café'), { same: 'כּ' }),
          L('ר', 'רֵישׁ', 'resh', 'r', 'una r dicha al fondo de la garganta, un poco como la r francesa. No vibra como la nuestra', ex('רֹאשׁ', 'rosh', 'cabeza')),
          L('שׁ', 'שִׁין', 'shin', 'sh', 'sh, como en show, o al pedir silencio: ¡shhh! El punto a la derecha la hace sh', ex('שָׁלוֹם', 'shalóm', 'hola, paz')),
          L('שׂ', 'שִׂין', 'sin', 's', 's, como en sol. El punto a la izquierda la hace s', ex('שָׂמֵחַ', 'saméaj', 'feliz'), { same: 'ס' }),
          L('ת', 'תָּו', 'tav', 't', 't, como en taza', ex('תּוֹדָה', 'todá', 'gracias'), { same: 'ט' }),
        ],
      },
      {
        key: 'vowels-1', title: 'Vocales 1 · a, e, i',
        items: [
          V('◌ַ', 'פַּתָּח', 'patáj', 'a', 'a, como la nuestra. Una rayita bajo la letra', ex('בַּת', 'bat', 'hija')),
          V('◌ָ', 'קָמָץ', 'kamáts', 'a', 'a, el mismo sonido que patáj. Una T chiquita bajo la letra', ex('שָׁם', 'sham', 'allá')),
          V('◌ֶ', 'סֶגּוֹל', 'segól', 'e', 'e, como la nuestra. Tres puntos bajo la letra', ex('יֶלֶד', 'yéled', 'niño')),
          V('◌ֵ', 'צֵירֵה', 'tséire', 'e', 'e, el mismo sonido que segol. Dos puntos lado a lado', ex('כֵּן', 'ken', 'sí'), 'antes de una yud muchas veces es ei, como en rey'),
          V('◌ִ', 'חִירִיק', 'jírik', 'i', 'i, como la nuestra. Un punto bajo la letra', ex('מִי', 'mi', 'quién'), 'muchas veces la sigue una yud'),
        ],
      },
      {
        key: 'vowels-2', title: 'Vocales 2 · o, u y la shva',
        items: [
          V('וֹ', 'חוֹלָם מָלֵא', 'jolám malé', 'o', 'o, como la nuestra. Una vav con un punto arriba', ex('טוֹב', 'tov', 'bueno')),
          V('◌ֹ', 'חוֹלָם', 'jolám', 'o', 'o, como la nuestra. Un punto arriba a la izquierda de la letra', ex('לֹא', 'lo', 'no')),
          V('וּ', 'שׁוּרוּק', 'shurúk', 'u', 'u, como la nuestra. Una vav con un punto adentro', ex('הוּא', 'hu', 'él')),
          V('◌ֻ', 'קֻבּוּץ', 'kubúts', 'u', 'u, el mismo sonido que shuruk. Tres puntos inclinados bajo la letra', ex('שֻׁלְחָן', 'shulján', 'mesa')),
          V('◌ְ', 'שְׁוָא', 'shva', 'e o nada', 'Una e muy corta, o ninguna vocal. Dos puntos, uno arriba del otro', ex('שְׁמוֹנֶה', 'shmóne', 'ocho'), 'al principio de una palabra muchas veces es una e corta; en medio, muchas veces nada'),
        ],
      },
      {
        key: 'vowels-3', title: 'Vocales 3 · las vocales cortas',
        items: [
          V('◌ֲ', 'חֲטַף פַּתָּח', 'jatáf patáj', 'a', 'a corta: una shva y un patáj juntos', ex('חֲבֵרָה', 'javerá', 'amiga'), 'casi siempre bajo álef, he, jet y áyin'),
          V('◌ֱ', 'חֲטַף סֶגּוֹל', 'jatáf segól', 'e', 'e corta: una shva y un segol juntos', ex('אֱלֹהִים', 'elohím', 'Dios')),
          V('◌ֳ', 'חֲטַף קָמָץ', 'jatáf kamáts', 'o', 'o corta: una shva y un kamats juntos', ex('צָהֳרַיִם', 'tsohoráyim', 'mediodía'), 'la más rara de las vocales'),
        ],
      },
    ],
  };
})();
