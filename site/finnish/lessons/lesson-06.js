/* Finnish course, lesson 6. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 6,
  title: 'Mökillä',
  titleEn: 'At the cottage',
  summary: 'Midsummer at a lakeside cottage, the sauna, nature, the light summer night.',
  scene: 'Midsummer Eve at Mikko\'s family cottage on Lake Saimaa. His mother Helena greets you on the jetty. The sauna is already warm and the sun will hardly set.',
  cast: [
    ['Helena', 'Mikko\'s mother'],
    ['Mikko', 'your friend']
  ],
  dialogue: [
    ['Helena', 'Tervetuloa mökille! Mikko on kertonut sinusta paljon.', 'Welcome to the cottage! Mikko has told us a lot about you.'],
    ['@', 'Kiitos kutsusta! Täällä on uskomattoman kaunista.', 'Thank you for the invitation! It\'s incredibly beautiful here.'],
    ['Mikko', 'Katso, miten tyyni järvi on. Aurinko heijastuu veteen.', 'Look how calm the lake is. The sun is reflected in the water.'],
    ['@', 'Paljonko kello on? On niin valoisaa.', 'What time is it? It\'s so light.'],
    ['Helena', 'Kello on kymmenen illalla. Juhannuksena aurinko laskee vasta lähellä puoltayötä.', 'It\'s ten in the evening. At Midsummer the sun doesn\'t set until nearly midnight.'],
    ['Mikko', 'Ja yöllä ei tule pimeää ollenkaan.', 'And at night it doesn\'t get dark at all.'],
    ['@', 'Ihmeellistä.', 'Amazing.'],
    ['Mikko', 'Sauna on lämmin. Mennäänkö saunaan?', 'The sauna is warm. Shall we go to the sauna?'],
    ['@', 'Mennään! Onko tämä puusauna?', 'Let\'s go! Is this a wood-heated sauna?'],
    ['Mikko', 'On. Isä lämmitti sen jo iltapäivällä. Ja tässä on vihta.', 'Yes. Dad heated it this afternoon. And here\'s a birch whisk.'],
    ['@', 'Koivun tuoksu on ihana.', 'The smell of birch is lovely.'],
    ['Helena', 'Muistakaa juoda vettä. Ja uikaa varovasti, järvi on vielä viileä.', 'Remember to drink water. And swim carefully, the lake is still cool.'],
    ['@', 'Vesi oli kylmää, mutta tunnen itseni aivan uudeksi ihmiseksi!', 'The water was cold, but I feel like a brand new person!'],
    ['Mikko', 'Niin minäkin. Tämä on kesän paras hetki.', 'Me too. This is the best moment of the summer.'],
    ['Helena', 'Nyt syödään. Tässä on uusia perunoita, silliä ja grillimakkaraa.', 'Now let\'s eat. Here are new potatoes, herring and grilled sausage.'],
    ['@', 'Minä toin torilta mansikoita jälkiruoaksi.', 'I brought strawberries from the market for dessert.'],
    ['Helena', 'Kiitos, ihanaa!', 'Thank you, how lovely!'],
    ['Mikko', 'Miltä Helsinki nyt tuntuu, kun olet asunut siellä jonkin aikaa?', 'How does Helsinki feel now that you\'ve lived there for a while?'],
    ['@', 'Se tuntuu kodilta. Minulla on asunto, työ ja uusia ystäviä.', 'It feels like home. I have an apartment, a job and new friends.'],
    ['Helena', 'Se on tärkeintä.', 'That\'s what matters most.'],
    ['Mikko', 'Kippis uudelle alulle!', 'Cheers to a new beginning!'],
    ['@', 'Kippis! Ja hyvää juhannusta kaikille!', 'Cheers! And happy Midsummer, everyone!']
  ],
  vocab: [
    ['kertoa', 'to tell'],
    ['Kiitos kutsusta!', 'Thank you for the invitation!'],
    ['uskomaton', 'incredible'],
    ['tyyni', 'calm, still (water, weather)'],
    ['järvi', 'lake'],
    ['vesi', 'water'],
    ['Paljonko kello on?', 'What time is it?'],
    ['illalla', 'in the evening'],
    ['Aurinko laskee.', 'The sun sets.'],
    ['puoliyö', 'midnight'],
    ['pimeä', 'dark'],
    ['ollenkaan', 'at all'],
    ['lämmittää', 'to heat, to warm'],
    ['puusauna', 'wood-heated sauna'],
    ['vihta', 'birch whisk (for the sauna)'],
    ['koivu', 'birch'],
    ['tuoksu', 'smell, scent'],
    ['uida', 'to swim'],
    ['varovasti', 'carefully'],
    ['ihminen', 'person, human being'],
    ['hetki', 'moment'],
    ['jälkiruoka', 'dessert'],
    ['Se tuntuu kodilta.', 'It feels like home.'],
    ['tärkeintä', 'the most important thing'],
    ['Kippis!', 'Cheers!'],
    ['Hyvää juhannusta!', 'Happy Midsummer!']
  ],
  posters: [
    { title: 'Past tense: olin = I was', rows: [['minä olin', 'I was'], ['sinä olit', 'you were'], ['hän oli', 'he / she was'], ['me olimme', 'we were'], ['te olitte', 'you (all) were'], ['he olivat', 'they were']] },
    { title: 'Telling people to do things', rows: [['Tule!', 'Come! (to one person)'], ['Tulkaa!', 'Come! (to several, or polite)'], ['Uikaa varovasti.', 'Swim carefully. (several)'], ['Mennään!', 'Let\'s go!']] },
    { title: 'How does it feel?', rows: [['Se tuntuu kodilta.', 'It feels like home.'], ['Miltä tuntuu?', 'How does it feel?'], ['Tuntuu hyvältä.', 'It feels good.'], ['Tunnen itseni uudeksi ihmiseksi.', 'I feel like a new person.']] }
  ],
  role: {
    task: 'Tell a friend about your Midsummer.',
    fi: 'Juhannuksena olin mökillä Saimaalla. Kävin saunassa ja uin järvessä. Yöllä ei tullut pimeää ollenkaan. Se tuntui ihanalta.',
    en: 'At Midsummer I was at a cottage on Lake Saimaa. I went to the sauna and swam in the lake. It didn\'t get dark at all at night. It felt wonderful.'
  }
});
