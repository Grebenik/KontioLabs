/* Finnish course, lesson 15. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 15,
  title: 'Vappu',
  titleEn: 'May Day',
  summary: 'the May Day picnic: white student caps, homemade sima, doughnuts, crowds in the park.',
  scene: 'The first of May. Half of Helsinki is picnicking in Kaivopuisto park, wearing white student caps. Sara, Lotta and Mikko have saved a spot on the grass, and Mikko has brought homemade sima.',
  cast: [
    ['Sara', 'your friend'],
    ['Lotta', 'Sara\'s sister'],
    ['Mikko', 'your friend, the sima maker'],
    ['Kaikki', 'everyone together']
  ],
  dialogue: [
    ['Sara', 'Hauskaa vappua! Missä sinun lakkisi on?', 'Happy May Day! Where\'s your cap?'],
    ['@', 'Tässä! Löysin ylioppilaslakkini muuttolaatikosta.', 'Here! I found my student cap in a moving box.'],
    ['Lotta', 'Se on vähän ruttuinen, mutta se sopii sinulle.', 'It\'s a bit crumpled, but it suits you.'],
    ['Mikko', 'Minä toin simaa ja munkkeja.', 'I brought sima and doughnuts.'],
    ['Lotta', 'Teitkö simaa itse?', 'Did you make the sima yourself?'],
    ['Mikko', 'Tein! Siinä on vettä, sokeria, sitruunaa, hiivaa ja rusinoita.', 'I did! It has water, sugar, lemon, yeast and raisins.'],
    ['Sara', 'Kun sima on valmista, rusinat nousevat pintaan.', 'When the sima is ready, the raisins rise to the top.'],
    ['@', 'Munkit ovat vielä lämpimiä. Mistä ostit ne?', 'The doughnuts are still warm. Where did you buy them?'],
    ['Mikko', 'Torilta aamulla. Jonossa oli sata ihmistä!', 'At the market this morning. There were a hundred people in the queue!'],
    ['Lotta', 'Katsokaa, kuinka paljon ihmisiä puistossa on!', 'Look how many people there are in the park!'],
    ['Sara', 'Koko Helsinki on täällä. Kaikilla on valkoiset lakit.', 'All of Helsinki is here. Everyone has a white cap.'],
    ['@', 'Ja ilmapalloja ja serpentiiniä.', 'And balloons and streamers.'],
    ['Mikko', 'Eilen illalla Havis Amanda sai lakin päähänsä.', 'Last night Havis Amanda got her cap on.'],
    ['@', 'Näin sen! Tuhannet ihmiset huusivat ja lauloivat.', 'I saw it! Thousands of people were cheering and singing.'],
    ['Sara', 'Ja nyt aurinko paistaa. Harvoin vappuna on näin lämmintä.', 'And now the sun is shining. It\'s rarely this warm on May Day.'],
    ['Lotta', 'Otetaanko yhteiskuva?', 'Shall we take a group photo?'],
    ['@', 'Otetaan! Kaikki lähemmäs.', 'Let\'s! Everyone closer.'],
    ['Mikko', 'Sanokaa "muikku"!', 'Say "muikku"!'],
    ['Kaikki', 'Muikku!', 'Muikku!'],
    ['Sara', 'Hauskaa vappua kaikille!', 'Happy May Day, everyone!']
  ],
  vocab: [
    ['vappu', 'May Day (the spring and student festival)'],
    ['Hauskaa vappua!', 'Happy May Day!'],
    ['lakki', 'cap'],
    ['ylioppilaslakki', 'white student cap (from finishing high school)'],
    ['muuttolaatikko', 'moving box'],
    ['ruttuinen', 'crumpled'],
    ['sopia', 'to suit; to fit; to agree'],
    ['sima', 'sima (homemade fermented lemon drink)'],
    ['munkki', 'doughnut; monk'],
    ['tehdä itse', 'to make yourself'],
    ['sitruuna', 'lemon'],
    ['hiiva', 'yeast'],
    ['rusina', 'raisin'],
    ['nousta', 'to rise, to get up'],
    ['pinta', 'surface'],
    ['jono', 'queue, line'],
    ['puisto', 'park'],
    ['ilmapallo', 'balloon'],
    ['serpentiini', 'paper streamers'],
    ['patsas', 'statue'],
    ['huutaa', 'to shout, to cheer'],
    ['tuhat', 'a thousand'],
    ['harvoin', 'rarely'],
    ['yhteiskuva', 'group photo'],
    ['lähemmäs', 'closer'],
    ['Sano muikku!', 'Say cheese! (literally: say "vendace")']
  ],
  posters: [
    { title: 'More than one', rows: [['lakki → lakit', 'cap → caps'], ['munkki → munkit', 'doughnut → doughnuts'], ['ilmapallo → ilmapallot', 'balloon → balloons'], ['paljon ihmisiä', 'a lot of people'], ['sata ihmistä', 'a hundred people']] },
    { title: 'What did you do?', rows: [['tein', 'I made, I did'], ['löysin', 'I found'], ['näin', 'I saw'], ['toin', 'I brought'], ['ostin', 'I bought']] },
    { title: 'Holidays', rows: [['uusivuosi', 'New Year (January)'], ['pääsiäinen', 'Easter (spring)'], ['vappu', 'May Day (1 May)'], ['juhannus', 'Midsummer (June)'], ['itsenäisyyspäivä', 'Independence Day (6 Dec)'], ['joulu', 'Christmas']] }
  ],
  role: {
    task: 'Tell someone how you spent May Day.',
    fi: 'Vappuna olin puistossa ystävien kanssa. Minulla oli valkoinen lakki. Söimme munkkeja ja joimme simaa. Aurinko paistoi koko päivän.',
    en: 'On May Day I was in the park with friends. I wore a white cap. We ate doughnuts and drank sima. The sun shone all day.'
  }
});
