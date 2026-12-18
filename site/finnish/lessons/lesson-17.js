/* Finnish course, lesson 17. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 17,
  title: 'Matka Tallinnaan',
  titleEn: 'A trip to Tallinn',
  summary: 'a day trip by ferry: documents, the ship, the old town, Finnish and Estonian, telling what you did.',
  scene: 'A Saturday in June. You and Anna take the morning ferry from Helsinki across the Gulf of Finland to Tallinn, the capital of Estonia, for a day in the old town.',
  cast: [
    ['Anna', 'your colleague and travel companion']
  ],
  dialogue: [
    ['Anna', 'Onko sinulla henkilökortti mukana? Tarvitset sen laivalla.', 'Have you got your ID card with you? You\'ll need it on the ship.'],
    ['@', 'On, ja passi myös varmuuden vuoksi.', 'Yes, and my passport too, just in case.'],
    ['Anna', 'Hyvä. Laiva lähtee Länsiterminaalista kello kahdeksan.', 'Good. The ship leaves from the West Terminal at eight.'],
    ['@', 'Kauanko matka kestää?', 'How long does the crossing take?'],
    ['Anna', 'Noin kaksi tuntia.', 'About two hours.'],
    ['@', 'Laiva on valtava! Täällä on kauppoja, ravintoloita ja jopa kasino.', 'The ship is enormous! There are shops, restaurants and even a casino.'],
    ['Anna', 'Mennään kannelle. Sieltä näkee Helsingin rannan.', 'Let\'s go up on deck. You can see the Helsinki shore from there.'],
    ['@', 'Tuulee kovaa, mutta näköala on upea.', 'It\'s very windy, but the view is wonderful.'],
    ['Anna', 'Tuolla näkyy jo Tallinnan vanhakaupunki.', 'Look, you can already see Tallinn\'s old town.'],
    ['@', 'Kadut ovat kapeita ja talot vanhoja. Kuin satukirjassa!', 'The streets are narrow and the houses are old. Like in a storybook!'],
    ['Anna', 'Vanhakaupunki on keskiaikainen. Se on Unescon maailmanperintökohde.', 'The old town is medieval. It\'s a UNESCO World Heritage Site.'],
    ['@', 'Ymmärtävätkö virolaiset suomea?', 'Do Estonians understand Finnish?'],
    ['Anna', 'Monet ymmärtävät, ja kielet ovat sukua. Esimerkiksi kala on viroksi myös kala.', 'Many do, and the languages are related. For example, the word for fish is "kala" in Estonian too.'],
    ['@', 'Hauskaa! Entä kiitos?', 'Fun! What about "thank you"?'],
    ['Anna', 'Aitäh. Se on vähän erilainen.', '"Aitäh". That one\'s a bit different.'],
    ['@', 'Kävimme kirkossa, söimme lounasta torilla ja kävelimme kaupunginmuurilla. Mikä päivä!', 'We visited a church, had lunch on the square and walked along the town wall. What a day!'],
    ['Anna', 'Ja sinä ostit kolme kiloa suklaata.', 'And you bought three kilos of chocolate.'],
    ['@', 'Ne ovat tuliaisia! Mikolle ja Saralle.', 'They\'re presents to take home! For Mikko and Sara.'],
    ['Anna', 'Kaikki kolme kiloa?', 'All three kilos?'],
    ['@', 'No... ehkä yksi kilo on minulle.', 'Well... maybe one kilo is for me.']
  ],
  vocab: [
    ['henkilökortti', 'ID card'],
    ['passi', 'passport'],
    ['varmuuden vuoksi', 'just in case'],
    ['lähteä', 'to leave, to depart'],
    ['tunti', 'hour; lesson'],
    ['valtava', 'enormous'],
    ['kauppa', 'shop, store'],
    ['jopa', 'even'],
    ['kansi', 'deck; lid, cover'],
    ['ranta', 'shore, beach'],
    ['näköala', 'view'],
    ['näkyä', 'to be visible, to show'],
    ['vanhakaupunki', 'old town'],
    ['katu', 'street'],
    ['kapea', 'narrow'],
    ['keskiaikainen', 'medieval'],
    ['maailmanperintökohde', 'World Heritage Site'],
    ['virolainen', 'Estonian (person)'],
    ['viroksi', 'in Estonian'],
    ['olla sukua', 'to be related'],
    ['esimerkiksi', 'for example'],
    ['erilainen', 'different'],
    ['kirkko', 'church'],
    ['muuri', 'wall (of a town or castle)'],
    ['suklaa', 'chocolate'],
    ['tuliaiset', 'presents brought home from a trip']
  ],
  posters: [
    { title: 'We did: past tense', rows: [['kävimme', 'we visited'], ['söimme', 'we ate'], ['kävelimme', 'we walked'], ['ostin', 'I bought'], ['olimme', 'we were']] },
    { title: 'Countries and languages', rows: [['Suomi, suomi, suomalainen', 'Finland, Finnish, a Finn'], ['Viro, viro, virolainen', 'Estonia, Estonian, an Estonian'], ['Ruotsi, ruotsi, ruotsalainen', 'Sweden, Swedish, a Swede'], ['Norja, norja, norjalainen', 'Norway, Norwegian, a Norwegian']] },
    { title: 'Travel', rows: [['lippu', 'ticket'], ['meno-paluu', 'return ticket'], ['lähtö', 'departure'], ['saapuminen', 'arrival'], ['matkalaukku', 'suitcase']] }
  ],
  role: {
    task: 'Tell a friend about a day trip.',
    fi: 'Lauantaina kävin Tallinnassa. Matka laivalla kesti kaksi tuntia. Kävelin vanhassakaupungissa, söin lounasta ja ostin tuliaisia.',
    en: 'On Saturday I went to Tallinn. The ferry crossing took two hours. I walked around the old town, had lunch and bought presents to take home.'
  }
});
