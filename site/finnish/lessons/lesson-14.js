/* Finnish course, lesson 14. See lesson-01.js for the format. */
FiCourse.addLesson({
  n: 14,
  title: 'Puhelimessa',
  titleEn: 'On the phone',
  summary: 'a phone call to sign up for a course, spelling your name, email and phone numbers.',
  scene: 'An April afternoon. You promised yourself you would learn to sail, so you call a sailing school in Helsinki to sign up for a beginners\' course. In this story your character\'s surname is Lehtinen.',
  cast: [
    ['Jenni', 'works at the sailing school office']
  ],
  dialogue: [
    ['Jenni', 'Purjehduskoulu Aalto, Jenni puhelimessa.', 'Aalto Sailing School, Jenni speaking.'],
    ['@', 'Hei, tässä on {name}. Soitan purjehduskurssista.', 'Hi, this is {name}. I\'m calling about the sailing course.'],
    ['Jenni', 'Hei! Kiinnostaako sinua alkeiskurssi?', 'Hi! Are you interested in the beginners\' course?'],
    ['@', 'Kyllä. En ole koskaan purjehtinut.', 'Yes. I\'ve never sailed before.'],
    ['Jenni', 'Se sopii hyvin. Seuraava kurssi alkaa toukokuun lopussa.', 'That\'s fine. The next course starts at the end of May.'],
    ['@', 'Kuinka kauan kurssi kestää?', 'How long does the course last?'],
    ['Jenni', 'Kaksi viikonloppua, lauantaina ja sunnuntaina kello kymmenestä neljään.', 'Two weekends, Saturday and Sunday from ten to four.'],
    ['@', 'Paljonko se maksaa?', 'How much does it cost?'],
    ['Jenni', 'Kolmesataaviisikymmentä euroa. Hintaan sisältyvät pelastusliivit ja kurssimateriaali.', 'Three hundred and fifty euros. Life jackets and course materials are included in the price.'],
    ['@', 'Hyvä. Haluaisin ilmoittautua.', 'Good. I\'d like to sign up.'],
    ['Jenni', 'Mikä on sukunimesi?', 'What\'s your surname?'],
    ['@', 'Lehtinen.', 'Lehtinen.'],
    ['Jenni', 'Voisitko tavata sen?', 'Could you spell that?'],
    ['@', 'Äl, ee, hoo, tee, ii, än, ee, än.', 'L, E, H, T, I, N, E, N.'],
    ['Jenni', 'Kiitos. Entä sähköpostiosoitteesi?', 'Thanks. And your email address?'],
    ['@', '{name} piste lehtinen ät esimerkki piste fi.', '{name}.lehtinen@esimerkki.fi'],
    ['Jenni', 'Ja puhelinnumero?', 'And your phone number?'],
    ['@', 'Nolla neljä nolla, yksi kaksi kolme, neljä viisi kuusi seitsemän.', '040 123 4567.'],
    ['Jenni', 'Selvä. Lähetän sinulle vahvistuksen sähköpostiin.', 'All right. I\'ll send you a confirmation by email.'],
    ['@', 'Pitääkö minun ottaa jotain mukaan?', 'Do I need to bring anything?'],
    ['Jenni', 'Lämpimät vaatteet, sadetakki ja kumisaappaat. Merellä on toukokuussa vielä kylmä.', 'Warm clothes, a raincoat and rubber boots. It\'s still cold at sea in May.'],
    ['@', 'Kiitos paljon! Kuulemiin.', 'Thanks a lot! Goodbye.'],
    ['Jenni', 'Kuulemiin!', 'Goodbye!']
  ],
  vocab: [
    ['puhelin', 'telephone'],
    ['Jenni puhelimessa.', 'Jenni speaking. (answering the phone)'],
    ['Tässä on...', 'This is... (on the phone)'],
    ['soittaa', 'to call, to phone'],
    ['kiinnostaa', 'to interest'],
    ['alkeiskurssi', 'beginners\' course'],
    ['en ole koskaan', 'I have never'],
    ['seuraava', 'next'],
    ['kestää', 'to last; to bear'],
    ['viikonloppu', 'weekend'],
    ['hinta', 'price'],
    ['sisältyä', 'to be included'],
    ['pelastusliivit', 'life jacket'],
    ['ilmoittautua', 'to sign up, to register'],
    ['sukunimi', 'surname, last name'],
    ['etunimi', 'first name'],
    ['tavata', 'to spell; to meet'],
    ['sähköposti', 'email'],
    ['ät', '@ (at, in email addresses)'],
    ['piste', 'dot, period'],
    ['puhelinnumero', 'phone number'],
    ['vahvistus', 'confirmation'],
    ['kumisaappaat', 'rubber boots'],
    ['meri', 'sea'],
    ['Kuulemiin!', 'Goodbye! (on the phone)']
  ],
  posters: [
    { title: 'On the phone', rows: [['Tässä on Aino.', 'This is Aino.'], ['Kuka puhuu?', 'Who\'s speaking?'], ['Hetkinen.', 'One moment.'], ['Soitan myöhemmin.', 'I\'ll call later.'], ['Kuulemiin!', 'Goodbye!']] },
    { title: 'Spelling in Finnish', rows: [['A, B, D, E', 'aa, bee, dee, ee'], ['H, I, J, K', 'hoo, ii, jii, koo'], ['L, M, N, R, S', 'äl, äm, än, är, äs'], ['T, U, V, Y', 'tee, uu, vee, yy'], ['Ä, Ö', 'ää, öö']] },
    { title: 'Numbers and email', rows: [['0', 'nolla'], ['040', 'nolla neljä nolla'], ['@', 'ät'], ['.', 'piste'], ['-', 'viiva']] }
  ],
  role: {
    task: 'Call to sign up for a course and give your details.',
    fi: 'Hei, tässä on {name}. Haluaisin ilmoittautua alkeiskurssille. Paljonko se maksaa? Puhelinnumeroni on nolla neljä nolla, yksi kaksi kolme.',
    en: 'Hi, this is {name}. I\'d like to sign up for the beginners\' course. How much does it cost? My phone number is 040 123.'
  }
});
