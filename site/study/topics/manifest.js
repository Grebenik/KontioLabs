/* Topic manifest — list every topic file the study system should load.
   Paths are relative to the study/ pages. Adding a new topic = create the
   topic file in study/topics/ and add one line here.
   The Finnish course lessons (../finnish/lessons/) register a deck each too;
   pages that load this manifest must load ../finnish/register.js first. */
SRS.manifest = [
  "topics/web-fundamentals.js",
  "topics/anthropic-architecture.js",
  "topics/ai-general.js",
  "topics/cybersecurity.js",
  "topics/networking.js",
  "topics/network-security.js",
  "topics/nist-csf.js",
  "topics/finnish-numbers.js",
  "topics/finnish-500-words.js",
  "topics/finnish-500-nouns.js",
  "../finnish/lessons/lesson-01.js",
  "../finnish/lessons/lesson-02.js",
  "../finnish/lessons/lesson-03.js",
  "../finnish/lessons/lesson-04.js",
  "../finnish/lessons/lesson-05.js",
  "../finnish/lessons/lesson-06.js",
  "../finnish/lessons/lesson-07.js",
  "../finnish/lessons/lesson-08.js",
  "../finnish/lessons/lesson-09.js",
  "../finnish/lessons/lesson-10.js",
  "../finnish/lessons/lesson-11.js",
  "../finnish/lessons/lesson-12.js",
  "../finnish/lessons/lesson-13.js",
  "../finnish/lessons/lesson-14.js",
  "../finnish/lessons/lesson-15.js",
  "../finnish/lessons/lesson-16.js",
  "../finnish/lessons/lesson-17.js",
  "../finnish/lessons/lesson-18.js",
  "topics/english-numbers.js",
  "topics/english-500-words.js",
  "topics/english-500-nouns.js",
  "topics/russian-numbers.js",
  "topics/russian-500-words.js",
  "topics/russian-500-nouns.js"
];
