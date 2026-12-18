/* Finnish course, lesson 16. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 16,
  title: 'Purjehduskurssilla',
  titleEn: 'The sailing course',
  summary: 'your first sail: the boat, the wind, left and right, instructions to one person.',
  scene: 'A breezy Saturday at the end of May. Your sailing course starts at a harbor in Helsinki. The instructor, Ville, hands you a life jacket and, to your surprise, the tiller.',
  cast: [
    ['Ville', 'the sailing instructor']
  ],
  dialogue: [
    ['Ville', 'Tervetuloa kurssille! Tämä on meidän veneemme, Merituuli.', 'Welcome to the course! This is our boat, the Merituuli.'],
    ['@', 'Se on kauniimpi kuin kuvissa.', 'It\'s more beautiful than in the pictures.'],
    ['Ville', 'Ensin pelastusliivit päälle. Merellä niitä pidetään aina.', 'Life jackets on first. At sea we always wear them.'],
    ['@', 'Selvä. Mihin minä istun?', 'All right. Where do I sit?'],
    ['Ville', 'Istu tänne, peräsimen viereen. Sinä ohjaat tänään.', 'Sit here, next to the tiller. You\'re steering today.'],
    ['@', 'Minäkö? Jo ensimmäisenä päivänä?', 'Me? On the very first day?'],
    ['Ville', 'Sinä juuri. Parhaiten oppii tekemällä.', 'Yes, you. You learn best by doing.'],
    ['Ville', 'Nyt nostetaan isopurje. Vedä tuosta köydestä.', 'Now we raise the mainsail. Pull on that rope.'],
    ['@', 'Näinkö?', 'Like this?'],
    ['Ville', 'Juuri noin. Hyvä! Nyt tuuli täyttää purjeen.', 'Exactly. Good! Now the wind is filling the sail.'],
    ['@', 'Vene liikkuu! Me purjehdimme!', 'The boat is moving! We\'re sailing!'],
    ['Ville', 'Käännä vähän vasemmalle. Tuolla edessä on kari.', 'Turn a little to the left. There\'s a rock up ahead.'],
    ['@', 'Vasemmalle... Näin?', 'To the left... Like this?'],
    ['Ville', 'Hyvä. Nyt suoraan eteenpäin, kohti tuota punaista poijua.', 'Good. Now straight ahead, toward that red buoy.'],
    ['@', 'Tuuli voimistuu. Vene kallistuu!', 'The wind is picking up. The boat is leaning over!'],
    ['Ville', 'Ei hätää, se on normaalia. Löysää vähän purjetta.', 'Don\'t worry, that\'s normal. Let the sail out a little.'],
    ['@', 'Nyt on parempi. Tämä on mahtavaa!', 'That\'s better. This is fantastic!'],
    ['Ville', 'Sinulla on luonnonlahjoja.', 'You\'re a natural.'],
    ['@', 'Kiitos! Odota, kun kerron tästä Mikolle.', 'Thanks! Just wait till I tell Mikko about this.'],
    ['Ville', 'Palataan satamaan. Ensi kerralla harjoitellaan rantautumista.', 'Let\'s head back to the harbor. Next time we\'ll practice coming in to dock.']
  ],
  vocab: [
    ['purjehduskurssi', 'sailing course'],
    ['vene', 'boat'],
    ['purjevene', 'sailboat'],
    ['pelastusliivit päälle', 'put on life jackets'],
    ['peräsin', 'rudder, tiller'],
    ['ohjata', 'to steer'],
    ['parhaiten', 'best (adverb)'],
    ['tekemällä', 'by doing'],
    ['nostaa', 'to raise, to lift'],
    ['purje', 'sail'],
    ['isopurje', 'mainsail'],
    ['vetää', 'to pull'],
    ['köysi', 'rope'],
    ['tuuli', 'wind'],
    ['täyttää', 'to fill'],
    ['liikkua', 'to move'],
    ['kääntää', 'to turn'],
    ['vasemmalle', 'to the left'],
    ['oikealle', 'to the right'],
    ['kari', 'rock, reef (in the water)'],
    ['suoraan eteenpäin', 'straight ahead'],
    ['poiju', 'buoy'],
    ['kallistua', 'to lean, to tilt'],
    ['löysätä', 'to loosen, to let out'],
    ['satama', 'harbor, port'],
    ['harjoitella', 'to practice']
  ],
  posters: [
    { title: 'Which way?', rows: [['vasemmalle', 'to the left'], ['oikealle', 'to the right'], ['suoraan eteenpäin', 'straight ahead'], ['taaksepäin', 'backward'], ['ylös, alas', 'up, down']] },
    { title: 'Telling one person', rows: [['Istu!', 'Sit!'], ['Vedä!', 'Pull!'], ['Käännä!', 'Turn!'], ['Odota!', 'Wait!'], ['Löysää!', 'Let it out!']] },
    { title: 'Where? To? From?', rows: [['satamassa', 'in the harbor'], ['satamaan', 'to the harbor'], ['satamasta', 'from the harbor'], ['merellä', 'at sea'], ['merelle', 'out to sea']] }
  ],
  role: {
    task: 'Steer someone else: tell them where to go.',
    fi: 'Istu tänne. Vedä köydestä. Käännä vähän oikealle. Nyt suoraan eteenpäin, kohti poijua. Hyvä!',
    en: 'Sit here. Pull the rope. Turn a little to the right. Now straight ahead, toward the buoy. Good!'
  }
});
