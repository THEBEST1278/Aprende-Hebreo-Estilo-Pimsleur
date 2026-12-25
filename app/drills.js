// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [hebreo, guía, significado]
// node tools/check_course.js también las revisa.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['בֹּקֶר טוֹב, מָה נִשְׁמָע?', 'bóker tov, ma nishmá?', 'Buenos días, ¿qué tal?'],
    ['עֶרֶב טוֹב, מָה נִשְׁמָע?', 'érev tov, ma nishmá?', 'Buenas noches, ¿qué tal?'],
    ['תּוֹדָה, אֲנִי בְּסֵדֶר', 'todá, aní beséder', 'Gracias, estoy bien.'],
    ['לֹא, תּוֹדָה', 'lo, todá', 'No, gracias.'],
    ['כֵּן, תּוֹדָה רַבָּה', 'ken, todá rabá', 'Sí, muchas gracias.'],
  ] },
  { unit: 'getting-by', items: [
    ['אֲנִי לֹא {יוֹדֵעַ|יוֹדַעַת} עִבְרִית', 'aní lo {yodéa|yodáat} ivrít', 'No sé hebreo.'],
    ['אֲנִי {מֵבִין|מְבִינָה} קְצָת עִבְרִית', 'aní {mevín|mevína} ktsat ivrít', 'Entiendo un poco de hebreo.'],
    ['אֲנִי לֹא {מְדַבֵּר|מְדַבֶּרֶת} סְפָרַדִּית', 'aní lo {medabér|medabéret} sfaradít', 'No hablo español.'],
    ['{>אַתָּה מֵבִין|אַתְּ מְבִינָה} עִבְרִית?', '{>atá mevín|at mevína} ivrít?', '¿Entiendes hebreo?'],
    ['מָה זֶה בְּעִבְרִית?', 'ma ze beivrít?', '¿Qué es esto en hebreo?'],
  ] },
  { unit: 'numbers', items: [
    ['אַחַת, שְׁתַּיִם, שָׁלוֹשׁ', 'aját, shtáyim, shalósh', 'uno, dos, tres'],
    ['שָׁלוֹשׁ, אַרְבַּע, חָמֵשׁ', 'shalósh, árba, jámesh', 'tres, cuatro, cinco'],
    ['שֵׁשׁ, שֶׁבַע, שְׁמוֹנֶה', 'shesh, shéva, shmóne', 'seis, siete, ocho'],
    ['תֵּשַׁע, עֶשֶׂר', 'tésha, éser', 'nueve, diez'],
    ['אֶפֶס חָמֵשׁ אַרְבַּע', 'éfes jámesh árba', 'cero cinco cuatro'],
  ] },
  { unit: 'money', items: [
    ['זֶה עוֹלֶה עֶשְׂרִים שֶׁקֶל', 'ze olé esrím shékel', 'Cuesta veinte shekels.'],
    ['זֶה עוֹלֶה חֲמִשִּׁים שֶׁקֶל', 'ze olé jamishím shékel', 'Cuesta cincuenta shekels.'],
    ['זֶה לֹא יָקָר', 'ze lo yakár', 'No es caro.'],
    ['זֶה זוֹל מִדַּי', 'ze zol midáy', 'Es demasiado barato.'],
    ['אֶפְשָׁר לְשַׁלֵּם בִּמְזוּמָן?', 'efshár leshalém bimzumán?', '¿Puedo pagar en efectivo?'],
  ] },
  { unit: 'want-have-can', items: [
    ['אֲנִי לֹא {רוֹצֶה|רוֹצָה} קָפֶה', 'aní lo {rotsé|rotsá} kafé', 'No quiero café.'],
    ['אֵין לִי זְמַן', 'ein li zman', 'No tengo tiempo.'],
    ['יֵשׁ לִי מַיִם', 'yesh li máyim', 'Tengo agua.'],
    ['{>אַתָּה צָרִיךְ|אַתְּ צְרִיכָה} עֶזְרָה?', '{>atá tsaríj|at tsrijá} ezrá?', '¿Necesitas ayuda?'],
    ['אֵין פֹּה אִינְטֶרְנֶט', 'ein po ínternet', 'Aquí no hay internet.'],
  ] },
  { unit: 'cafe', items: [
    ['תֵּה עִם חָלָב, בְּבַקָּשָׁה', 'te im jaláv, bevakashá', 'Té con leche, por favor.'],
    ['קָפֶה בְּלִי חָלָב', 'kafé bli jaláv', 'Café sin leche.'],
    ['תֵּה בְּלִי סוּכָּר', 'te bli sukár', 'Té sin azúcar.'],
    ['הָפוּךְ קָטָן, בְּבַקָּשָׁה', 'hafúj katán, bevakashá', 'Un café con leche chico, por favor.'],
    ['כּוֹס תֵּה, בְּבַקָּשָׁה', 'kos te, bevakashá', 'Una taza de té, por favor.'],
  ] },
  { unit: 'food', items: [
    ['זֶה לֹא חָרִיף', 'ze lo jaríf', 'No es picante.'],
    ['אֲנִי לֹא {רָעֵב|רְעֵבָה}', 'aní lo {raév|reevá}', 'No tengo hambre.'],
    ['אֲנִי {צָמֵא|צְמֵאָה} מְאוֹד', 'aní {tsamé|tsmeá} meód', 'Tengo mucha sed.'],
    ['זֶה טָעִים, אֲבָל זֶה חָרִיף', 'ze taím, avál ze jaríf', 'Está rico, pero es picante.'],
  ] },
  { unit: 'directions', items: [
    ['זֶה לֹא רָחוֹק', 'ze lo rajók', 'No está lejos.'],
    ['זֶה שָׁם, יָמִינָה', 'ze sham, yamína', 'Está allá, a la derecha.'],
    ['זֶה פֹּה, שְׂמֹאלָה', 'ze po, smóla', 'Está aquí, a la izquierda.'],
    ['{>תִּפְנֶה|תִּפְנִי} שְׂמֹאלָה', '{>tifné|tifní} smóla', 'Da vuelta a la izquierda.'],
    ['זֶה קָרוֹב לַיָּם', 'ze karóv layám', 'Está cerca de la playa.'],
  ] },
  { unit: 'days', items: [
    ['הַיּוֹם יוֹם רִאשׁוֹן', 'hayóm yom rishón', 'Hoy es domingo.'],
    ['מָחָר יוֹם שֵׁנִי', 'majár yom shení', 'Mañana es lunes.'],
    ['נִתְרָאֶה בְּיוֹם חֲמִישִׁי', 'nitraé beyóm jamishí', 'Nos vemos el jueves.'],
    ['נִתְרָאֶה בַּשָּׁבוּעַ הַבָּא', 'nitraé bashavúa habá', 'Nos vemos la próxima semana.'],
  ] },
  { unit: 'telling-time', items: [
    ['הַשָּׁעָה שְׁתַּיִם', 'hashaá shtáyim', 'Son las dos.'],
    ['הַשָּׁעָה חָמֵשׁ וָחֵצִי', 'hashaá jámesh vajétsi', 'Son las cinco y media.'],
    ['הַשָּׁעָה שָׁלוֹשׁ וָרֶבַע', 'hashaá shalósh varéva', 'Son las tres y cuarto.'],
    ['עוֹד עֶשֶׂר דַּקּוֹת', 'od éser dakót', 'En diez minutos más.'],
  ] },
  { unit: 'weather', items: [
    ['קַר מְאוֹד הַיּוֹם', 'kar meód hayóm', 'Hoy hace mucho frío.'],
    ['מָחָר חַם', 'majár jam', 'Mañana hace calor.'],
    ['לֹא חַם לִי', 'lo jam li', 'No tengo calor.'],
    ['יוֹרֵד גֶּשֶׁם הַיּוֹם', 'yoréd guéshem hayóm', 'Hoy llueve.'],
  ] },
  { unit: 'feelings', items: [
    ['אֲנִי לֹא {עָיֵף|עֲיֵפָה}', 'aní lo {ayéf|ayefá}', 'No tengo sueño.'],
    ['אֲנִי {עָיֵף|עֲיֵפָה} מְאוֹד', 'aní {ayéf|ayefá} meód', 'Tengo mucho sueño.'],
    ['{>אַתָּה עָצוּב|אַתְּ עֲצוּבָה}?', '{>atá atsúv|at atsuvá}?', '¿Estás triste?'],
    ['אֲנִי {שָׂמֵחַ|שְׂמֵחָה} מְאוֹד', 'aní {saméaj|smejá} meód', 'Estoy muy feliz.'],
  ] },
  { unit: 'health', items: [
    ['אֵין לִי תְּרוּפָה', 'ein li trufá', 'No tengo medicina.'],
    ['אֲנִי {צָרִיךְ|צְרִיכָה} תְּרוּפָה', 'aní {tsaríj|tsrijá} trufá', 'Necesito medicina.'],
    ['אֲנִי {מַרְגִּישׁ|מַרְגִּישָׁה} טוֹב', 'aní {marguísh|marguishá} tov', 'Me siento bien.'],
    ['{>אַתָּה מַרְגִּישׁ|אַתְּ מַרְגִּישָׁה} טוֹב?', '{>atá marguísh|at marguishá} tov?', '¿Te sientes bien?'],
  ] },
  { unit: 'opinions', items: [
    ['זֶה לֹא יָפֶה', 'ze lo yafé', 'No es bonito.'],
    ['זֶה לֹא מְעַנְיֵן', 'ze lo meanyén', 'No es interesante.'],
    ['זֶה חָשׁוּב מְאוֹד', 'ze jashúv meód', 'Es muy importante.'],
    ['אֲנִי {מַעֲדִיף|מַעֲדִיפָה} תֵּה', 'aní {maadíf|maadífa} te', 'Prefiero té.'],
  ] },
  { unit: 'past-1', items: [
    ['אָכַלְתִּי לֶחֶם', 'ajálti léjem', 'Comí pan.'],
    ['קָנִיתִי קָפֶה', 'kaníti kafé', 'Compré café.'],
    ['הָלַכְתִּי לַשּׁוּק', 'halájti lashúk', 'Fui al mercado.'],
    ['הָיִיתִי בַּשּׁוּק', 'hayíti bashúk', 'Estuve en el mercado.'],
    ['לֹא יָשַׁנְתִּי טוֹב', 'lo yashánti tov', 'No dormí bien.'],
  ] },
  { unit: 'past-2', items: [
    ['הוּא הָיָה בְּאֵילַת', 'hu hayá beeilát', 'Él estuvo en Eilat.'],
    ['הִיא הָלְכָה לַיָּם', 'hi haljá layám', 'Ella fue a la playa.'],
    ['הוּא אָכַל פָלָאפֶל', 'hu ajál faláfel', 'Él comió falafel.'],
    ['מָה הִיא אָכְלָה?', 'ma hi ajlá?', '¿Qué comió ella?'],
  ] },
  { unit: 'future-1', items: [
    ['מָחָר אֵלֵךְ לַיָּם', 'majár eléj layám', 'Mañana voy a ir a la playa.'],
    ['מָחָר אֶקְנֶה לֶחֶם', 'majár ekné léjem', 'Mañana voy a comprar pan.'],
    ['נֹאכַל בַּשּׁוּק', 'nojál bashúk', 'Vamos a comer en el mercado.'],
    ['אֶהְיֶה בִּירוּשָׁלַיִם בְּעוֹד שָׁבוּעַ', 'ehyé birushaláyim beód shavúa', 'Voy a estar en Jerusalén en una semana.'],
  ] },
  { unit: 'infinitives', items: [
    ['אֲנִי {רוֹצֶה|רוֹצָה} לִקְנוֹת לֶחֶם', 'aní {rotsé|rotsá} liknót léjem', 'Quiero comprar pan.'],
    ['אֲנִי {צָרִיךְ|צְרִיכָה} לִישׁוֹן', 'aní {tsaríj|tsrijá} lishón', 'Necesito dormir.'],
    ['אֲנִי לֹא {יָכוֹל|יְכוֹלָה} לֶאֱכוֹל בָּשָׂר', 'aní lo {yajól|yejolá} leejól basár', 'No puedo comer carne.'],
    ['אָסוּר לֶאֱכוֹל פֹּה', 'asúr leejól po', 'Aquí no se puede comer.'],
  ] },
  { unit: 'already-never', items: [
    ['כְּבָר הָיִיתִי בְּאֵילַת', 'kvar hayíti beeilát', 'Ya estuve en Eilat.'],
    ['אַף פַּעַם לֹא אָכַלְתִּי פָלָאפֶל', 'af páam lo ajálti faláfel', 'Nunca he comido falafel.'],
    ['עוֹד לֹא אָכַלְתִּי', 'od lo ajálti', 'Todavía no como.'],
    ['אֲנִי תָּמִיד {שָׂמֵחַ|שְׂמֵחָה}', 'aní tamíd {saméaj|smejá}', 'Siempre estoy feliz.'],
  ] },
];
