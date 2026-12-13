/* Reading Aloud (Mon 14 Dec, 14:00, 5 pts) – 3 stories from the Primary 1 Reading Aloud booklet:
   5. Christmas Time, 8. The Forest, 9. Play Outside.
   Includes full-story read-aloud cards (with 🔊 model speech), tricky-phrase pronunciation drills,
   and strictly matter-of-fact teacher comprehension questions (both with story text and oral recall). */
(function () {
  const { shuffle } = SG;
  const Q = [];
  const add = q => Q.push(Object.assign({ lang: 'en' }, q));

  const STORIES = [
    {
      id: 'xmas',
      title: '5. Christmas Time',
      icon: '🎄',
      lines: [
        'It is Christmas.',
        "Harry's mother gives Harry a toy.",
        'The toy is in the box.',
        'Harry takes off the lid. He sees the toy.',
        'It is a car. The car is blue.',
        'Harry likes the gift.',
        'He hugs and kisses his mother.',
        'His mother smiles.'
      ],
      phrases: [
        'It is Christmas.',
        "Harry's mother gives Harry a toy.",
        'Harry takes off the lid.',
        'He hugs and kisses his mother.'
      ],
      qs: [
        ['What holiday is it in the story?', 'Christmas', ['New Year', 'Halloween'], 'The story says: "It is Christmas."'],
        ['Who gives Harry a toy?', 'His mother', ['His father', 'His brother'], 'The story says: "Harry\'s mother gives Harry a toy."'],
        ['Where is the toy?', 'In the box', ['Under the bed', 'On the table'], 'The story says: "The toy is in the box."'],
        ['What toy does Harry get?', 'A car', ['A robot', 'A ball'], 'The story says: "It is a car."'],
        ['What colour is the car?', 'Blue', ['Red', 'Yellow'], 'The story says: "The car is blue."'],
        ['What does Harry do to his mother?', 'He hugs and kisses her', ['He gives her a book', 'He runs outside'], 'The story says: "He hugs and kisses his mother."'],
        ['What does Harry\'s mother do at the end?', 'She smiles', ['She cries', 'She sleeps'], 'The story says: "His mother smiles."']
      ]
    },
    {
      id: 'forest',
      title: '8. The Forest',
      icon: '🏕️',
      lines: [
        'Grace likes to go to the forest.',
        'She can wear T-shirt and jeans.',
        'She likes to go with her father and brother.',
        'They can do a lot of fun things.',
        'They like to build a tent and campfire.',
        'They pick up branches on the ground.',
        'They have a good time in the forest.'
      ],
      phrases: [
        'Grace likes to go to the forest.',
        'She can wear T-shirt and jeans.',
        'They like to build a tent and campfire.',
        'They pick up branches on the ground.'
      ],
      qs: [
        ['Who is the girl in the story?', 'Grace', ['Anna', 'Lily'], 'The story says: "Grace likes to go to the forest."'],
        ['Where does Grace like to go?', 'To the forest', ['To the beach', 'To the zoo'], 'The story says: "Grace likes to go to the forest."'],
        ['What clothes can Grace wear to the forest?', 'T-shirt and jeans', ['A dress and hat', 'A swimsuit'], 'The story says: "She can wear T-shirt and jeans."'],
        ['Who does Grace like to go with?', 'Her father and brother', ['Her mother and sister', 'Her teacher'], 'The story says: "She likes to go with her father and brother."'],
        ['What do they like to build in the forest?', 'A tent and campfire', ['A sandcastle', 'A treehouse'], 'The story says: "They like to build a tent and campfire."'],
        ['What do they pick up on the ground?', 'Branches', ['Flowers', 'Shells'], 'The story says: "They pick up branches on the ground."']
      ]
    },
    {
      id: 'outside',
      title: '9. Play Outside',
      icon: '☀️',
      lines: [
        'On Sunday, the children are playing outside in the playground.',
        'They are playing swings, sand and going down the slide.',
        "It's good to play outside.",
        'You can receive Vitamin D that comes from the sun.',
        'Vitamin D is important for your bones',
        'but remember to use sun cream when you are in the sun.'
      ],
      phrases: [
        'On Sunday, the children are playing outside in the playground.',
        'They are playing swings, sand and going down the slide.',
        'You can receive Vitamin D that comes from the sun.',
        'Vitamin D is important for your bones.',
        'Remember to use sun cream when you are in the sun.'
      ],
      qs: [
        ['When are the children playing outside?', 'On Sunday', ['On Monday', 'On Friday'], 'The story says: "On Sunday, the children are playing outside..."'],
        ['Where are the children playing?', 'In the playground', ['In the classroom', 'In the forest'], 'The story says: "...playing outside in the playground."'],
        ['What are the children playing in the playground?', 'Swings, sand and the slide', ['Football and tennis', 'Hide and seek'], 'The story says: "They are playing swings, sand and going down the slide."'],
        ['What vitamin comes from the sun?', 'Vitamin D', ['Vitamin A', 'Vitamin C'], 'The story says: "You can receive Vitamin D that comes from the sun."'],
        ['What is Vitamin D important for?', 'Your bones', ['Your hair', 'Your clothes'], 'The story says: "Vitamin D is important for your bones."'],
        ['What should you remember to use when you are in the sun?', 'Sun cream', ['An umbrella', 'A warm coat'], 'The story says: "...remember to use sun cream when you are in the sun."']
      ]
    }
  ];

  function build() {
    STORIES.forEach(s => {
      const fullText = s.lines.join(' ');
      const storyHTML = `<div class="storybox"><div class="stitle">${s.icon} ${s.title}</div>${s.lines.join('<br>')}</div>`;

      // 1. Full story read-aloud card
      add({
        id: 'read-' + s.id,
        topic: 'Read the story aloud',
        type: 'read',
        secs: 90,
        prompt: storyHTML,
        say: `${s.title}. ${fullText}`,
        show: s.title
      });

      // 2. Tricky phrase read-aloud drills
      s.phrases.forEach((ph, i) => {
        add({
          id: 'ph-' + s.id + '-' + i,
          topic: 'Key phrases (Read aloud)',
          type: 'read',
          secs: 25,
          prompt: `<div style="font-size:20px;opacity:.7;margin-bottom:8px">${s.icon} ${s.title}</div>${ph}`,
          say: ph,
          show: ph
        });
      });

      // 3. Matter-of-fact teacher questions WITH story text visible + auto-spoken teacher question
      s.qs.forEach(([q, a, wrong, ex], i) => {
        add({
          id: 'q-' + s.id + '-' + i,
          topic: s.title,
          type: 'choice',
          listen: true,
          secs: 45,
          prompt: `<div class="passage"><b>${s.icon} ${s.title}</b><br>${s.lines.join(' ')}</div><b>🎧 ${q}</b>`,
          say: q,
          choices: shuffle([a, ...wrong]),
          answer: a,
          explain: ex
        });

        // 4. Oral recall version (teacher asks aloud after closing the story!)
        add({
          id: 'oq-' + s.id + '-' + i,
          topic: 'Teacher asks (Oral Q&A)',
          type: 'choice',
          listen: true,
          secs: 40,
          pic: s.icon,
          prompt: `<small>${s.title}</small><br><b>🎧 ${q}</b>`,
          say: `About ${s.title.replace(/^\d+\.\s*/, '')}. ${q}`,
          choices: shuffle([a, ...wrong]),
          answer: a,
          explain: ex
        });
      });
    });
  }

  SG.register({
    id: 'reading_aloud',
    name: 'Reading Aloud',
    icon: '📢',
    color: '#9b5de5',
    exam: '2026-12-14',
    lang: 'en',
    pool() { Q.length = 0; build(); const s = new Set(); return Q.filter(q => !s.has(q.id) && s.add(q.id)); }
  });
})();
