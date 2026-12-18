/* Finnish course, lesson 8. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 8,
  title: 'Kirjastossa',
  titleEn: 'At the library',
  summary: 'getting a library card, books, hobbies, what you like and how often.',
  scene: 'A Saturday in September. Sara takes you to Oodi, the big central library across from the Parliament building. You want a library card, and the two of you talk about what you do in your free time.',
  cast: [
    ['Sara', 'your friend, the history student'],
    ['Kirjastonhoitaja', 'a librarian']
  ],
  dialogue: [
    ['Sara', 'Tämä on Oodi, Helsingin keskustakirjasto. Eikö olekin upea?', 'This is Oodi, Helsinki\'s central library. Isn\'t it amazing?'],
    ['@', 'Todella upea! Rakennus on kuin laiva.', 'Really amazing! The building is like a ship.'],
    ['Sara', 'Täällä voi lainata kirjoja, mutta myös pelata, ommella ja soittaa.', 'You can borrow books here, but you can also play games, sew and play music.'],
    ['@', 'Ihanko totta? Haluaisin kirjastokortin.', 'Really? I\'d like a library card.'],
    ['Kirjastonhoitaja', 'Hei! Kortin saa ilmaiseksi. Tarvitsen vain henkilöllisyystodistuksen.', 'Hi! The card is free. I just need some ID.'],
    ['@', 'Tässä on ajokorttini.', 'Here\'s my driver\'s license.'],
    ['Kirjastonhoitaja', 'Kiitos. Valitse nelinumeroinen tunnusluku.', 'Thanks. Choose a four-digit PIN.'],
    ['@', 'Selvä. Valmista.', 'OK. Done.'],
    ['Kirjastonhoitaja', 'Ole hyvä, tässä on korttisi. Laina-aika on neljä viikkoa.', 'Here you go, here\'s your card. The loan period is four weeks.'],
    ['@', 'Kiitos paljon!', 'Thank you very much!'],
    ['Sara', 'Mitä sinä luet mieluiten?', 'What do you like reading most?'],
    ['@', 'Pidän dekkareista. Entä sinä?', 'I like crime novels. And you?'],
    ['Sara', 'Minä luen historiaa, tietysti. Ja runoja.', 'I read history, of course. And poems.'],
    ['@', 'Mitä muuta harrastat?', 'What other hobbies do you have?'],
    ['Sara', 'Laulan kuorossa ja käyn uimassa kaksi kertaa viikossa. Entä sinä?', 'I sing in a choir and go swimming twice a week. And you?'],
    ['@', 'Minä valokuvaan ja pelaan sulkapalloa.', 'I take photos and play badminton.'],
    ['Sara', 'Sulkapalloa? Minäkin pelasin sitä koulussa!', 'Badminton? I played it at school too!'],
    ['@', 'Pelataanko joskus yhdessä?', 'Shall we play together sometime?'],
    ['Sara', 'Mielellään! Vaikka ensi torstaina?', 'Gladly! How about next Thursday?'],
    ['@', 'Sopii. Mutta ensin etsitään hyvä kirja.', 'That works. But first let\'s find a good book.'],
    ['Sara', 'Dekkarit ovat kolmannessa kerroksessa. Mennään portaita.', 'The crime novels are on the third floor. Let\'s take the stairs.'],
    ['@', 'Mennään!', 'Let\'s go!']
  ],
  vocab: [
    ['kirjasto', 'library'],
    ['upea', 'amazing, magnificent'],
    ['rakennus', 'building'],
    ['laiva', 'ship'],
    ['lainata', 'to borrow; to lend'],
    ['pelata', 'to play (a game or sport)'],
    ['ommella', 'to sew'],
    ['kirjastokortti', 'library card'],
    ['ilmaiseksi', 'free of charge'],
    ['henkilöllisyystodistus', 'proof of identity, ID'],
    ['ajokortti', 'driver\'s license'],
    ['tunnusluku', 'PIN code'],
    ['laina-aika', 'loan period'],
    ['lukea', 'to read'],
    ['mieluiten', 'most of all, preferably'],
    ['dekkari', 'crime novel'],
    ['runo', 'poem'],
    ['harrastaa', 'to do as a hobby'],
    ['kuoro', 'choir'],
    ['käydä uimassa', 'to go swimming'],
    ['kaksi kertaa viikossa', 'twice a week'],
    ['valokuvata', 'to take photos'],
    ['sulkapallo', 'badminton'],
    ['joskus', 'sometimes, sometime'],
    ['mielellään', 'gladly'],
    ['portaat', 'stairs']
  ],
  posters: [
    { title: 'pitää + -sta = to like', rows: [['Pidän musiikista.', 'I like music.'], ['Pidän kirjoista.', 'I like books.'], ['Pidätkö kahvista?', 'Do you like coffee?'], ['En pidä kylmästä.', 'I don\'t like the cold.']] },
    { title: 'lukea = to read', rows: [['minä luen', 'I read'], ['sinä luet', 'you read'], ['hän lukee', 'he / she reads'], ['me luemme', 'we read'], ['te luette', 'you (all) read'], ['he lukevat', 'they read']] },
    { title: 'How often?', rows: [['joka päivä', 'every day'], ['kerran viikossa', 'once a week'], ['kaksi kertaa viikossa', 'twice a week'], ['joskus', 'sometimes'], ['ei koskaan', 'never']] }
  ],
  role: {
    task: 'Tell a new friend about your hobbies.',
    fi: 'Vapaa-ajalla luen dekkareita ja valokuvaan. Pelaan sulkapalloa kerran viikossa. Pidän myös musiikista.',
    en: 'In my free time I read crime novels and take photos. I play badminton once a week. I also like music.'
  }
});
