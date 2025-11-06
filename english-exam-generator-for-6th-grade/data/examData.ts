
import { Test, QuestionType } from '../types';

export const tests: Test[] = [
  {
    id: 'test1',
    title: 'TEST 1',
    sections: [
      {
        id: 't1s1',
        title: 'I. Choose the word/phrase/sentence (A, B, C or D) that best fits the space or best answers the question given in each sentence.',
        instructions: '(3.5 pts)',
        points: 3.5,
        questions: [
          { id: 't1q1', type: QuestionType.MultipleChoice, question: 'Which word has the underlined part pronounced differently from that of the others?', options: ['watch<u>es</u>', 'wash<u>es</u>', 'go<u>es</u>', 'wish<u>es</u>'], correctAnswer: 2 },
          { id: 't1q2', type: QuestionType.MultipleChoice, question: 'Which word has the underlined part pronounced differently from that of the others?', options: ['c<u>a</u>bin', 'f<u>a</u>ntastic', 'fl<u>a</u>t', 'libr<u>a</u>ry'], correctAnswer: 3 },
          { id: 't1q3', type: QuestionType.MultipleChoice, question: 'Which word has a different stress pattern from that of the others?', options: ['pre<b>sen</b>ter', 'rou<b>tine</b>', '<b>trans</b>fer', '<b>fes</b>tival'], correctAnswer: 0 },
          { id: 't1q4', type: QuestionType.MultipleChoice, question: 'Which word has a different stress pattern from that of the others?', options: ['<b>al</b>ways', '<b>house</b>work', 'in<b>vite</b>', '<b>daugh</b>ter'], correctAnswer: 2 },
          { id: 't1q5', type: QuestionType.MultipleChoice, question: "John: Is cooking your favorite activity? - Kate: No! I'm not good _____ cooking.", options: ['on', 'in', 'at', 'to'], correctAnswer: 2 },
          { id: 't1q6', type: QuestionType.MultipleChoice, question: "Bill: I prefer reading, where can I go on the cruise ship? Vicky: There's a _____ on the ship.", options: ['library', 'square', 'shop', 'cinema'], correctAnswer: 0 },
          { id: 't1q7', type: QuestionType.MultipleChoice, question: 'Kenny: Where do you visit for holidays? Danny: I sometimes _____ Da Lat for holidays.', options: ['visits', 'visit', 'visiting', 'to visit'], correctAnswer: 1 },
          { id: 't1q8', type: QuestionType.MultipleChoice, question: "Fred: Excuse me. Are we near the _____ station here? Rosie: Yes, it's at the corner.", options: ['bike', 'bus', 'plane', 'ship'], correctAnswer: 1 },
          { id: 't1q9', type: QuestionType.MultipleChoice, question: 'Bruce: What can I do in London in August? - Dean: You _____ enjoy the Notting Hill Carnival in London every August.', options: ['are', 'do', 'like', 'can'], correctAnswer: 3 },
          { id: 't1q10', type: QuestionType.MultipleChoice, question: 'Hung: What does she like doing in her free time? Na: She _____ into chatting online.', options: ['are', 'is', 'am', 'be'], correctAnswer: 1 },
          { id: 't1q11', type: QuestionType.MultipleChoice, question: "Linh: What is your dad like? An: My dad is very _____. He makes us laugh a lot.", options: ['quiet', 'friendly', 'funny', 'lazy'], correctAnswer: 2 },
          { id: 't1q12', type: QuestionType.MultipleChoice, question: "Ha: What subject do you like? Hoa: History is an _____ subject. I love learning about the past!", options: ['interesting', 'favorite', 'difficult', 'boring'], correctAnswer: 0 },
          { id: 't1q13', type: QuestionType.MultipleChoice, question: 'Ngan: How does he do his homework? Mark: He always does his homework _____.', options: ['luckily', 'hardly', 'funnily', 'carefully'], correctAnswer: 3 },
          { id: 't1q14', type: QuestionType.MultipleChoice, question: 'Andy: Oh, Hi! How are things? - Mark: “__________”', options: ['Good, thanks!', 'I’m sorry.', 'Are you sure?', 'That’s OK.'], correctAnswer: 0 },
        ],
      },
      {
        id: 't1s2',
        title: 'II. Look at the sign or the notice. Choose the best answer (A, B, C or D).',
        instructions: '(0.5 pt)',
        points: 0.5,
        questions: [
            { id: 't1q15', type: QuestionType.Notice, question: 'What does the sign mean?', sign: 'dog_leash', options: ['No dogs can come here without their owners.', 'All dogs must be on a leash.', 'Blind people can come here with their dogs.', 'You can feed the dogs here.'], correctAnswer: 1 },
            { id: 't1q16', type: QuestionType.Notice, question: 'What does the sign mean?', sign: 'no_hunting', options: ['No hunting animals.', 'Hunting animals is allowed.', 'Protect the animals.', 'Play with the animals.'], correctAnswer: 0 },
        ],
      },
      {
        id: 't1s3',
        title: 'V. Use the correct form of the word given in each sentence.',
        instructions: '(1.5 pts)',
        points: 1.5,
        questions: [
            { id: 't1q17', type: QuestionType.WordForm, sentence: 'There are many tall _____ in this city.', word: 'build', correctAnswer: 'buildings' },
            { id: 't1q18', type: QuestionType.WordForm, sentence: 'We explored the forest in complete _____.', word: 'safe', correctAnswer: 'safety' },
            { id: 't1q19', type: QuestionType.WordForm, sentence: 'Da Nang is an _____ city with beautiful beaches.', word: 'interest', correctAnswer: 'interesting' },
            { id: 't1q20', type: QuestionType.WordForm, sentence: 'She is _____ because she usually gets bad marks.', word: 'happy', correctAnswer: 'unhappy' },
            { id: 't1q21', type: QuestionType.WordForm, sentence: 'Please walk _____ there. There’s a bus station ahead.', word: 'slow', correctAnswer: 'slowly' },
            { id: 't1q22', type: QuestionType.WordForm, sentence: 'Linda usually _____ her homework after school.', word: 'do', correctAnswer: 'does' },
        ],
      },
      {
        id: 't1s4',
        title: 'VI. Look at the entry of the word \'mobile\' in a dictionary. Use what you can get from the entry to complete the sentences with two or three words.',
        instructions: '(0.5 pt)',
        points: 0.5,
        questions: [
          {
            id: 't1q23',
            type: QuestionType.Dictionary,
            entry: {
              word: 'mobile',
              pronunciationUK: '/ˈməʊbaɪl/',
              pronunciationUS: '/ˈmoʊbəl/',
              definition: '(usually before noun) connected with mobile phones, tablets, etc.',
              examples: [
                'What’s your mobile number?',
                'Mobile users spent 35 per cent more time on their devices this year.',
                'mobile apps aimed at children',
                'mobile networks/operators (= companies that provide mobile phone services)',
              ],
            },
            questions: [
              { id: 't1q23a', sentence: '__________ are the people who use mobile phones, tablets, laptops...', correctAnswer: 'Mobile users' },
              { id: 't1q23b', sentence: 'These __________ are more suitable for young adults than teenagers.', correctAnswer: 'mobile apps' },
            ],
          },
        ],
      },
    ],
  },
    {
    id: 'test2',
    title: 'TEST 2',
    sections: [
      {
        id: 't2s1',
        title: 'I. Choose the word/phrase/sentence (A, B, C or D) that best fits the space or best answers the question given in each sentence.',
        instructions: '(3.5 pts)',
        points: 3.5,
        questions: [
          { id: 't2q1', type: QuestionType.MultipleChoice, question: 'Which word has the underlined part pronounced differently from that of the others?', options: ['watch<u>es</u>', 'finish<u>es</u>', 'like<u>s</u>', 'miss<u>es</u>'], correctAnswer: 2 },
          { id: 't2q2', type: QuestionType.MultipleChoice, question: 'Which word has the underlined part pronounced differently from that of the others?', options: ['g<u>a</u>me', 'h<u>a</u>ve', 'm<u>a</u>ke', 'n<u>a</u>me'], correctAnswer: 1 },
          { id: 't2q3', type: QuestionType.MultipleChoice, question: 'Which word has a different stress pattern from that of the others?', options: ['<b>tea</b>cher', '<b>stu</b>dent', 'pa<b>rent</b>', '<b>li</b>brary'], correctAnswer: 2 },
          { id: 't2q4', type: QuestionType.MultipleChoice, question: 'Which word has a different stress pattern from that of the others?', options: ['<b>lis</b>ten', 'de<b>scribe</b>', 'en<b>joy</b>', 'a<b>rrive</b>'], correctAnswer: 0 },
          { id: 't2q5', type: QuestionType.MultipleChoice, question: "Mai: What are you into? My: I’m not really interested _____ the film.", options: ['in', 'on', 'at', 'up'], correctAnswer: 0 },
          { id: 't2q6', type: QuestionType.MultipleChoice, question: "Nam: Who is she? Nga: She is my _____. She is my father’s mother.", options: ['cousin', 'aunt', 'grandmother', 'sister'], correctAnswer: 2 },
          { id: 't2q7', type: QuestionType.MultipleChoice, question: 'Tom: Where can you find fourteen million books? Vicky: In a large _____.', options: ['cafe', 'library', 'park', 'market'], correctAnswer: 1 },
          { id: 't2q8', type: QuestionType.MultipleChoice, question: "Mark: What is your favorite subject? Ben: My favorite subject is _____.", options: ['English', 'lesson', 'test', 'break'], correctAnswer: 0 },
          { id: 't2q9', type: QuestionType.MultipleChoice, question: 'Mary: What do you do with your brother at the weekend? Ben: I _____ video games with him.', options: ['go', 'watch', 'play', 'do'], correctAnswer: 2 },
        ],
      },
    ]
  }
];
