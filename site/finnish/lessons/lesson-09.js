/* Finnish course, lesson 9. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 9,
  title: 'Ruskaretki',
  titleEn: 'An autumn hike in Lapland',
  summary: 'clothes, weather, nature and animals on an autumn hike in Lapland.',
  scene: 'Late September in Pallas-Yllästunturi National Park in Lapland. You, Mikko and Anna have come north for ruska, the short season when the fells turn red and yellow. It was below freezing this morning.',
  cast: [
    ['Mikko', 'your friend, who never forgets the sausages'],
    ['Anna', 'your colleague, an experienced hiker']
  ],
  dialogue: [
    ['Mikko', 'Huomenta! Oletko valmis? Tänään kävelemme viisitoista kilometriä.', 'Morning! Are you ready? Today we\'re walking fifteen kilometers.'],
    ['@', 'Melkein. Mitä minun pitää pukea päälle?', 'Almost. What should I wear?'],
    ['Anna', 'Pukeudu kerroksittain. Ensin villapaita, sitten takki.', 'Dress in layers. A wool sweater first, then a jacket.'],
    ['Mikko', 'Ja ota sadetakki mukaan. Lapissa sää vaihtuu nopeasti.', 'And take a raincoat. In Lapland the weather changes quickly.'],
    ['@', 'Tarvitsenko pipon?', 'Do I need a hat?'],
    ['Anna', 'Tarvitset. Aamulla oli kaksi astetta pakkasta.', 'You do. It was two degrees below zero this morning.'],
    ['@', 'Ainakin minulla on hyvät kengät.', 'At least I have good shoes.'],
    ['Mikko', 'Hyvä. Lähdetään!', 'Good. Let\'s go!'],
    ['@', 'Katsokaa noita värejä! Maa on punainen, ja koivut ovat keltaisia.', 'Look at those colors! The ground is red, and the birches are yellow.'],
    ['Anna', 'Sitä sanotaan ruskaksi. Se kestää vain pari viikkoa.', 'That\'s called ruska. It only lasts a couple of weeks.'],
    ['Mikko', 'Tuolla on poroja! Ollaan hiljaa, etteivät ne pelästy.', 'There are reindeer over there! Let\'s be quiet so they don\'t get scared.'],
    ['@', 'Ne ovat niin lähellä! Saanko ottaa kuvan?', 'They\'re so close! May I take a picture?'],
    ['Anna', 'Ota vain, mutta älä mene liian lähelle.', 'Go ahead, but don\'t go too close.'],
    ['@', 'Voi ei, alkaa sataa.', 'Oh no, it\'s starting to rain.'],
    ['Mikko', 'Puetaan sadetakit päälle. Laavu on kilometrin päässä.', 'Let\'s put our raincoats on. The shelter is a kilometer away.'],
    ['Anna', 'Tehdään tuli ja keitetään kahvia.', 'Let\'s make a fire and boil some coffee.'],
    ['@', 'Nuotiokahvi maistuu aina parhaalta.', 'Campfire coffee always tastes best.'],
    ['Mikko', 'Ja minulla on makkaraa repussa.', 'And I have sausages in my backpack.'],
    ['@', 'Tietysti sinulla on!', 'Of course you do!'],
    ['Anna', 'Sade loppui. Katsokaa, sateenkaari!', 'The rain has stopped. Look, a rainbow!'],
    ['@', 'Tämä on paras päivä pitkään aikaan.', 'This is the best day in a long time.']
  ],
  vocab: [
    ['retki', 'trip, outing, hike'],
    ['valmis', 'ready'],
    ['pukea päälle', 'to put on (clothes)'],
    ['pukeutua', 'to get dressed'],
    ['villapaita', 'wool sweater'],
    ['takki', 'jacket, coat'],
    ['sadetakki', 'raincoat'],
    ['sää', 'weather'],
    ['vaihtua', 'to change'],
    ['nopeasti', 'quickly'],
    ['pipo', 'knit hat, beanie'],
    ['pakkanen', 'frost, below-zero weather'],
    ['kenkä', 'shoe'],
    ['väri', 'color'],
    ['ruska', 'autumn colors (in Lapland)'],
    ['poro', 'reindeer'],
    ['hiljaa', 'quietly; be quiet'],
    ['kuva', 'picture, photo'],
    ['Älä mene!', 'Don\'t go!'],
    ['Alkaa sataa.', 'It\'s starting to rain.'],
    ['laavu', 'lean-to shelter'],
    ['tuli', 'fire'],
    ['nuotio', 'campfire'],
    ['maistua', 'to taste (of something)'],
    ['sateenkaari', 'rainbow']
  ],
  posters: [
    { title: 'Clothes', rows: [['paita', 'shirt'], ['housut', 'trousers'], ['takki', 'jacket, coat'], ['kengät', 'shoes'], ['pipo', 'hat'], ['käsineet', 'gloves']] },
    { title: 'What is the weather like?', rows: [['Sataa.', 'It\'s raining.'], ['Aurinko paistaa.', 'The sun is shining.'], ['Tuulee.', 'It\'s windy.'], ['On pakkasta.', 'It\'s below freezing.'], ['On lämmintä.', 'It\'s warm.']] },
    { title: 'Must: minun täytyy', rows: [['minun täytyy', 'I must'], ['sinun täytyy', 'you must'], ['hänen täytyy', 'he / she must'], ['Minun pitää lähteä.', 'I have to go.'], ['Älä unohda!', 'Don\'t forget!']] }
  ],
  role: {
    task: 'Tell a friend what to wear on a hike, and why.',
    fi: 'Pukeudu kerroksittain. Ota villapaita, pipo ja sadetakki. Lapissa sää vaihtuu nopeasti, ja aamulla on pakkasta.',
    en: 'Dress in layers. Take a wool sweater, a hat and a raincoat. In Lapland the weather changes quickly, and the mornings are below freezing.'
  }
});
