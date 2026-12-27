// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [hebreo, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["פָּתוּחַ", "patúaj", "Abierto"],
    ["סָגוּר הַיּוֹם", "sagúr hayóm", "Cerrado hoy"],
    ["יְצִיאָה", "yetziá", "Salida"],
    ["שֵׁירוּתִים", "sherutím", "Baño"],
    ["בֵּית מִרְקַחַת", "béit mirkájat", "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Noa se presenta", kind: "Una presentación", lines: [
    ["שָׁלוֹם! קוֹרְאִים לִי נוֹעָה.", "shalóm! korím li nóa.", "¡Hola! Me llamo Noa."],
    ["אֲנִי גָּרָה בְּחֵיפָה.", "aní gára bejáifa.", "Vivo en Haifa."],
    ["אֲנִי בַּת שְׁלוֹשִׁים, וַאֲנִי מוֹרָה.", "aní bat shloshím, vaaní morá.", "Tengo treinta años y soy maestra."],
    ["אֲנִי נְשׂוּאָה, וְיֵשׁ לִי שְׁנֵי יְלָדִים.", "aní nesuá, veyésh li shnéi yeladím.", "Estoy casada y tengo dos hijos."],
    ["אֲנִי אוֹהֶבֶת מוּזִיקָה.", "aní ohévet múzika.", "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Noa?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["שָׁלוֹם! סְלִיחָה, אֲנִי מְאַחֵר.", "shalóm! slijá, aní meajér.", "¡Hola! Perdón, voy tarde."],
    ["יוֹרֵד הַרְבֵּה גֶּשֶׁם.", "yoréd harbé guéshem.", "Está lloviendo mucho."],
    ["אֲנִי בָּאוֹטוֹבּוּס.", "aní baótobus.", "Estoy en el autobús."],
    ["עוֹד עֶשֶׂר דַּקּוֹת אֲנִי בְּבֵית הַקָּפֶה.", "od éser dakót aní bevéit hakafé.", "Llego al café en diez minutos."],
    ["אֲנִי מְאוֹד רָעֵב! לְהִתְרָאוֹת!", "aní meód raév! lehitraót!", "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["{>לֵךְ|לְכִי} לַשּׁוּק, בְּבַקָּשָׁה.", "{>lej|lejí} lashúk, bevakashá.", "Por favor, ve al mercado."],
    ["אֲנַחְנוּ צְרִיכִים לֶחֶם, חָלָב וּבֵיצִים.", "anájnu tzrijím léjem, jaláv ubeitzím.", "Necesitamos pan, leche y huevos."],
    ["וְקִילוֹ עַגְבָנִיּוֹת.", "vekílo agvaniyót.", "Y un kilo de tomates."],
    ["{>אַל תִּקְנֶה|אַל תִּקְנִי} דָּג: זֶה יָקָר מִדַּי.", "{>al tikné|al tikní} dag: ze yakár midáy.", "No compres pescado: es demasiado caro."],
    ["תּוֹדָה! נִתְרָאֶה הָעֶרֶב.", "todá! nitraé haérev.", "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Un mensaje desde Eilat", kind: "Un mensaje", lines: [
    ["שָׁלוֹם! אֲנִי עַכְשָׁיו בְּאֵילַת.", "shalóm! aní ajsháv beeilát.", "¡Hola! Ahora estoy en Eilat."],
    ["זֹאת הַפַּעַם הָרִאשׁוֹנָה שֶׁלִּי פֹּה, וְזֶה מְאוֹד יָפֶה.", "zot hapáam harishoná shelí po, veze meód yafé.", "Es mi primera vez aquí, y es muy bonito."],
    ["אֶתְמוֹל הָלַכְתִּי לַמּוּזֵיאוֹן.", "etmól halájti lamuzeón.", "Ayer fui al museo."],
    ["הָאוֹכֶל טָעִים מְאוֹד, וְזֶה זוֹל.", "haójel taím meód, veze zol.", "La comida es muy buena y es barata."],
    ["מָחָר יֵרֵד גֶּשֶׁם, אָז אֲנִי נִשְׁאֶרֶת בַּמָּלוֹן.", "majár yeréd guéshem, az aní nishéret bamalón.", "Mañana va a llover, así que me quedo en el hotel."],
    ["אֲנִי מִתְגַּעְגַּעַת {>אֵלֶיךָ|אֵלַיִךְ}!", "aní mitgaagáat {>eléija|eláyij}!", "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["שָׁלוֹם, {>חָמוּד|חֲמוּדָה}! מָה {>שְׁלוֹמְךָ|שְׁלוֹמֵךְ} הַיּוֹם?", "shalóm, {>jamúd|jamudá}! ma {>shlomjá|shloméj} hayóm?", "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["אִמָּא {>שֶׁלְּךָ|שֶׁלָּךְ} אוֹמֶרֶת שֶׁיֵּשׁ {>לְךָ|לָךְ} חוֹם.", "íma {>sheljá|sheláj} oméret sheyésh {>lejá|laj} jom.", "Tu mamá dice que tienes fiebre."],
    ["{>תִּשְׁתֶּה|תִּשְׁתִּי} תֵּה {>וְתִישַׁן|וְתִישְׁנִי} הַרְבֵּה.", "{>tishté|tishtí} te {>vetishán|vetishní} harbé.", "Toma té y duerme mucho."],
    ["{>אַל תֵּלֵךְ|אַל תֵּלְכִי} לָעֲבוֹדָה מָחָר.", "{>al teléj|al teljí} laavodá majár.", "No vayas al trabajo mañana."],
    ["אֲנִי מִתְפַּלֶּלֶת {>עָלֶיךָ|עָלַיִךְ}.", "aní mitpalélet {>aléja|aláyij}.", "Estoy orando por ti."],
    ["רְפוּאָה שְׁלֵמָה! שֶׁאֱלֹהִים יְבָרֵךְ {>אוֹתְךָ|אוֹתָךְ}!", "refuá shlemá! sheelohím yevaréj {>otjá|otáj}!", "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["יוֹם אֶחָד, שָׂרָה הָלְכָה לַשּׁוּק.", "yom ejád, sára haljá lashúk.", "Un día, Sara fue al mercado."],
    ["פִּתְאוֹם הִיא אָמְרָה: \"אֵיפֹה הָאַרְנָק שֶׁלִּי?\"", "pitóm hi amrá: \"éifo haarnák shelí?\"", "De repente dijo: «¿Dónde está mi billetera?»."],
    ["הִיא הָיְתָה מְאוֹד מוּדְאֶגֶת.", "hi haitá meód mudéguet.", "Estaba muy preocupada."],
    ["אִישׁ אֶחָד אָמַר: \"זֶה הָאַרְנָק שֶׁלָּךְ?\"", "ish ejád amár: \"ze haarnák sheláj?\"", "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"כֵּן! תּוֹדָה!\" אָמְרָה שָׂרָה.", "\"ken! todá!\" amrá sára.", "«¡Sí! ¡Gracias!», dijo Sara."],
    ["בַּסּוֹף הִיא הָיְתָה שְׂמֵחָה. \"בָּרוּךְ הַשֵּׁם!\"", "basóf hi haitá smejá. \"barúj hashém!\"", "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Sara?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
