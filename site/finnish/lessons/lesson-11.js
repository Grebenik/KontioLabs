/* Finnish course, lesson 11. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 11,
  title: 'Joulu',
  titleEn: 'Christmas',
  summary: 'Christmas Eve with Finnish traditions: rice porridge, the almond, Santa\'s visit.',
  scene: 'Christmas Eve. You are spending Christmas in Helsinki, and your landlady Rauha has invited you downstairs. Her six-year-old grandson Eetu is visiting. By now you and Rauha say "sinä" to each other.',
  cast: [
    ['Rauha', 'your landlady'],
    ['Eetu', 'Rauha\'s six-year-old grandson'],
    ['Joulupukki', 'the Finnish Father Christmas']
  ],
  dialogue: [
    ['Rauha', 'Hyvää joulua, {name}! Tule sisään, ulkona on kylmä.', 'Merry Christmas, {name}! Come in, it\'s cold outside.'],
    ['@', 'Hyvää joulua, Rauha! Kiitos kutsusta. Toin sinulle joulukukan.', 'Merry Christmas, Rauha! Thank you for inviting me. I brought you a Christmas flower.'],
    ['Rauha', 'Hyasintti! Kuinka kaunis. Se tuoksuu joululta.', 'A hyacinth! How beautiful. It smells of Christmas.'],
    ['Rauha', 'Tässä on lapsenlapseni Eetu. Hän on kuusivuotias.', 'This is my grandson Eetu. He\'s six.'],
    ['Eetu', 'Hei! Tiesitkö, että joulupukki tulee tänään?', 'Hi! Did you know that Father Christmas is coming today?'],
    ['@', 'Ihanko totta? Mistä hän tulee?', 'Really? Where does he come from?'],
    ['Eetu', 'Korvatunturilta, tietysti! Hänellä on poroja.', 'From Korvatunturi, of course! He has reindeer.'],
    ['@', 'Oletko ollut kiltti tänä vuonna?', 'Have you been good this year?'],
    ['Eetu', 'Olen! No... melkein aina.', 'Yes! Well... almost always.'],
    ['Rauha', 'Nyt syödään riisipuuroa. Puurossa on yksi manteli.', 'Now we\'ll have rice porridge. There\'s one almond in the porridge.'],
    ['Rauha', 'Se, joka löytää sen, saa toivoa jotakin.', 'Whoever finds it gets to make a wish.'],
    ['Eetu', 'Minä löysin sen! Minä löysin mantelin!', 'I found it! I found the almond!'],
    ['@', 'Onneksi olkoon! Mitä sinä toivot?', 'Congratulations! What will you wish for?'],
    ['Eetu', 'Se on salaisuus.', 'That\'s a secret.'],
    ['Rauha', 'Illalla syödään kinkkua, laatikoita ja rosollia.', 'In the evening we\'ll have ham, casseroles and beetroot salad.'],
    ['@', 'Kuulostaa juhlalta. Minä autan kattamaan pöydän.', 'That sounds like a feast. I\'ll help set the table.'],
    ['Eetu', 'Joku koputtaa! Se on joulupukki!', 'Someone\'s knocking! It\'s Father Christmas!'],
    ['Joulupukki', 'Hyvää joulua! Onko täällä kilttejä lapsia?', 'Merry Christmas! Are there any good children here?'],
    ['Eetu', 'On! Minä olen kiltti!', 'Yes! I\'m good!'],
    ['Joulupukki', 'Ja kuka sinä olet?', 'And who are you?'],
    ['@', 'Minä olen {name}. Olen ollut kiltti... melkein aina.', 'I\'m {name}. I\'ve been good... almost always.'],
    ['Rauha', 'Hyvää joulua kaikille!', 'Merry Christmas, everyone!']
  ],
  vocab: [
    ['joulu', 'Christmas'],
    ['Hyvää joulua!', 'Merry Christmas!'],
    ['ulkona', 'outside'],
    ['joulukukka', 'Christmas flower'],
    ['tuoksua', 'to smell (of something)'],
    ['lapsenlapsi', 'grandchild'],
    ['kuusivuotias', 'six-year-old'],
    ['joulupukki', 'Father Christmas, Santa Claus'],
    ['kiltti', 'good, well-behaved, kind'],
    ['tänä vuonna', 'this year'],
    ['melkein', 'almost'],
    ['riisipuuro', 'rice porridge'],
    ['manteli', 'almond'],
    ['löytää', 'to find'],
    ['toivoa', 'to wish, to hope'],
    ['salaisuus', 'secret'],
    ['kinkku', 'ham'],
    ['laatikko', 'box; casserole'],
    ['rosolli', 'beetroot salad'],
    ['juhla', 'celebration, party'],
    ['kattaa pöytä', 'to set the table'],
    ['koputtaa', 'to knock'],
    ['lapsi', 'child'],
    ['joku', 'someone'],
    ['Onnellista uutta vuotta!', 'Happy New Year!']
  ],
  posters: [
    { title: 'Good wishes', rows: [['Hyvää joulua!', 'Merry Christmas!'], ['Onnellista uutta vuotta!', 'Happy New Year!'], ['Hyvää viikonloppua!', 'Have a nice weekend!'], ['Hyvää yötä!', 'Good night!'], ['Hyvää ruokahalua!', 'Enjoy your meal!']] },
    { title: 'Have you...? olen ollut', rows: [['olen ollut', 'I have been'], ['olen syönyt', 'I have eaten'], ['olen löytänyt', 'I have found'], ['Oletko ollut kiltti?', 'Have you been good?'], ['En ole syönyt.', 'I haven\'t eaten.']] },
    { title: 'Family', rows: [['äiti, isä', 'mother, father'], ['isoäiti (mummo)', 'grandmother (granny)'], ['isoisä (vaari)', 'grandfather (grandpa)'], ['sisko, veli', 'sister, brother'], ['lapsenlapsi', 'grandchild']] }
  ],
  role: {
    task: 'Tell someone how you spent Christmas.',
    fi: 'Jouluaattona olin naapurini luona. Söimme riisipuuroa, kinkkua ja rosollia. Joulupukki tuli käymään. Se oli ihana joulu.',
    en: 'On Christmas Eve I was at my neighbor\'s. We ate rice porridge, ham and beetroot salad. Father Christmas came to visit. It was a lovely Christmas.'
  }
});
