/* Finnish course, lesson 1. "@" in the dialogue is the learner's role.
   Tokens: {name} {job} {jobEn} {city} {cityIne} {cityEla} (filled from the
   learner's chosen identity). Requires finnish/register.js. */
FiCourse.addLesson({
  n: 1,
  title: 'Asemalla',
  titleEn: 'At the station',
  summary: 'arriving in Helsinki, greetings, saying who you are and where you are from.',
  scene: 'A morning in May. Your train from {city} pulls into Helsinki Central Station. Your old friend Mikko is waiting on the platform with his friend Sara. You are moving to Helsinki for a new job.',
  cast: [
    ['Mikko', 'your old friend, a bus driver in Helsinki'],
    ['Sara', 'Mikko\'s friend, a history student']
  ],
  dialogue: [
    ['Mikko', 'Hei! Tervetuloa Helsinkiin!', 'Hi! Welcome to Helsinki!'],
    ['@', 'Hei, Mikko! Kiitos. Onpa kiva nähdä sinua.', 'Hi, Mikko! Thanks. It\'s so nice to see you.'],
    ['Mikko', 'Kiva nähdä sinuakin. Miten matka meni?', 'Nice to see you too. How was the trip?'],
    ['@', 'Hyvin, kiitos. Juna oli ajoissa, ja matka oli rauhallinen.', 'Good, thanks. The train was on time, and the journey was peaceful.'],
    ['Mikko', 'Kauanko matka kesti?', 'How long did the trip take?'],
    ['@', 'Aika kauan, mutta luin kirjaa ja katselin maisemia ikkunasta.', 'Quite a while, but I read a book and watched the scenery from the window.'],
    ['Mikko', 'Tämä on ystäväni Sara. Hänkin asuu Helsingissä.', 'This is my friend Sara. She lives in Helsinki too.'],
    ['Sara', 'Hei! Hauska tutustua.', 'Hi! Nice to meet you.'],
    ['@', 'Hauska tutustua. Minä olen {name}.', 'Nice to meet you. I\'m {name}.'],
    ['Sara', 'Mistä olet kotoisin, {name}?', 'Where are you from, {name}?'],
    ['@', 'Olen kotoisin {cityEla}. Nyt muutan Helsinkiin.', 'I\'m from {city}. Now I\'m moving to Helsinki.'],
    ['Sara', 'Ai, todellako? Miksi?', 'Oh, really? Why?'],
    ['@', 'Sain uuden työn pienestä mediayhtiöstä. Olen {job}.', 'I got a new job at a small media company. I\'m {jobEn}.'],
    ['Sara', 'Hienoa! Onneksi olkoon!', 'Great! Congratulations!'],
    ['@', 'Kiitos! Entä sinä? Mitä sinä teet?', 'Thanks! And you? What do you do?'],
    ['Sara', 'Opiskelen historiaa yliopistossa.', 'I study history at the university.'],
    ['Mikko', 'Ja minä ajan bussia, kuten tiedät.', 'And I drive a bus, as you know.'],
    ['@', 'Onpa täällä kylmä!', 'It\'s really cold here!'],
    ['Mikko', 'Toukokuussa on vielä viileää, ja meren rannalla tuulee aina.', 'In May it\'s still cool, and by the sea it\'s always windy.'],
    ['Sara', 'Onko sinulla paljon tavaraa?', 'Do you have a lot of luggage?'],
    ['@', 'Ei ole. Vain tämä iso laukku ja reppu.', 'No. Just this big bag and a backpack.'],
    ['Mikko', 'Hyvä. Voit asua minun luonani, kunnes löydät oman asunnon.', 'Good. You can stay at my place until you find your own apartment.'],
    ['@', 'Kiitos, Mikko. Olet todellinen ystävä.', 'Thank you, Mikko. You\'re a true friend.'],
    ['Mikko', 'Mennään raitiovaunulla. Pysäkki on tuolla, aseman edessä.', 'Let\'s take the tram. The stop is over there, in front of the station.'],
    ['@', 'Kuinka kaukana sinun kotisi on?', 'How far away is your home?'],
    ['Mikko', 'Ei kovin kaukana. Noin viisitoista minuuttia.', 'Not very far. About fifteen minutes.'],
    ['Sara', 'Minä menen metrolla. Nähdään!', 'I\'m taking the metro. See you!'],
    ['@', 'Nähdään! Hei hei!', 'See you! Bye!'],
    ['Mikko', 'No niin, {name}. Tervetuloa uuteen kotikaupunkiin!', 'Well then, {name}. Welcome to your new home town!']
  ],
  vocab: [
    ['hei', 'hi, hello (also: bye)'],
    ['tervetuloa', 'welcome'],
    ['kiitos', 'thank you'],
    ['hauska tutustua', 'nice to meet you'],
    ['matka', 'trip, journey'],
    ['juna', 'train'],
    ['ajoissa', 'on time'],
    ['kirja', 'book'],
    ['ystävä', 'friend'],
    ['Mistä olet kotoisin?', 'Where are you from?'],
    ['muuttaa', 'to move (home); to change'],
    ['uusi', 'new'],
    ['työ', 'work, job'],
    ['Onneksi olkoon!', 'Congratulations!'],
    ['opiskella', 'to study'],
    ['yliopisto', 'university'],
    ['kylmä', 'cold'],
    ['viileä', 'cool'],
    ['tuulee', 'it is windy'],
    ['laukku', 'bag'],
    ['asunto', 'apartment, flat'],
    ['raitiovaunu', 'tram'],
    ['pysäkki', 'stop (tram or bus)'],
    ['kaukana', 'far away'],
    ['Nähdään!', 'See you!'],
    ['kotikaupunki', 'home town']
  ],
  posters: [
    { title: 'olla = to be', rows: [['minä olen', 'I am'], ['sinä olet', 'you are'], ['hän on', 'he / she is'], ['me olemme', 'we are'], ['te olette', 'you (all) are'], ['he ovat', 'they are']] },
    { title: 'Missä? Mistä? Mihin?', rows: [['Helsingissä', 'in Helsinki'], ['Helsingistä', 'from Helsinki'], ['Helsinkiin', 'to Helsinki'], ['Turussa / Turusta / Turkuun', 'in / from / to Turku']] },
    { title: 'en ole = I am not', rows: [['en ole', 'I am not'], ['et ole', 'you are not'], ['ei ole', 'he / she is not'], ['emme ole', 'we are not'], ['ette ole', 'you (all) are not'], ['eivät ole', 'they are not']] }
  ],
  role: {
    task: 'Introduce yourself to someone new.',
    fi: 'Hei! Minä olen {name}. Olen kotoisin {cityEla}, mutta nyt asun Helsingissä. Olen {job}.',
    en: 'Hi! I\'m {name}. I\'m from {city}, but now I live in Helsinki. I\'m {jobEn}.'
  }
});
