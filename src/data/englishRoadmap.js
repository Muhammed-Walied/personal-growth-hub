export const ENGLISH_LANES = [
  {
    id: 'fe',
    title: 'LISTENING',
    sub: 'Ear Training & Dictation',
    blocks: [
      {
        id: 'eng-l-1',
        title: 'Ear Training & Short Dictation',
        sub: 'DailyDictation & Listen A Minute',
        start: 1, span: 2, row: 1, grade: 1, level: 'أساسي (A1-A2)',
        subtopics: [
          'DailyDictation: Short Stories (15 min/day)',
          'Catching Small Words (a, an, the, in, on, to)',
          'Numbers, Dates, Prices & Spelling Dictation',
          'Listen A Minute Daily 1-Min Warm-up',
          'Listening First Without Subtitles, Then Checking Text'
        ],
        project: 'إنهاء 30 قصة قصيرة على DailyDictation بدقة إملاء فوق 85%.',
        resources: [
          { name: 'DailyDictation (Short Stories)', tag: 'تدريب إملاء تفاعلي مجاني', url: 'https://dailydictation.com/' },
          { name: 'Listen A Minute', tag: 'تمارين استماع سريعة 1 دقيقة', url: 'https://listenaminute.com/' }
        ]
      },
      {
        id: 'eng-l-2',
        title: 'Conversations & Weak Forms',
        sub: 'BBC 6 Min & ESL Lab',
        start: 2, span: 2, row: 2, grade: 2, level: 'أساسي (A2-B1)',
        subtopics: [
          'DailyDictation: Daily Conversations',
          'BBC 6 Minute English Episodes',
          'Recognizing Weak Forms (and, of, to, for, can)',
          'Randall’s ESL Listening Lab Quizzes',
          'British Council A2/B1 Listening Exercises'
        ],
        project: 'سماع حلقة BBC 6 Minute English يومياً وتلخيص 3 أفكار منها.',
        resources: [
          { name: 'BBC Learning English (6 Minute)', tag: 'بودكاست تعليمي مجاني', url: 'https://www.bbc.co.uk/learningenglish/' },
          { name: 'Randall’s ESL Listening Lab', tag: 'اختبارات استماع تفاعلية', url: 'https://www.esl-lab.com/' }
        ]
      },
      {
        id: 'eng-l-3',
        title: 'Connected Speech & Fast Rhythm',
        sub: 'LingoClip & Linking Sounds',
        start: 4, span: 1, row: 1, grade: 2, level: 'متوسط (B1)',
        subtopics: [
          'LingoClip (LyricsTraining) Daily Fill-in-the-Blanks',
          'Linking Consonant-to-Vowel Sounds',
          'Natural Reductions (gonna, wanna, gotta, kinda)',
          'Watching Short Clips with English Subtitles Only'
        ],
        project: 'إتمام 15 تمرين على LingoClip بمستوى Intermediate.',
        resources: [
          { name: 'LingoClip (LyricsTraining)', tag: 'تدريب الإيقاع والكلام المتصل', url: 'https://lingoclip.app/en' },
          { name: 'Rachel’s English (Connected Speech)', tag: 'قناة يوتيوب للنطق الأمريكي', url: 'https://www.youtube.com/@rachelsenglish' }
        ]
      },
      {
        id: 'eng-l-4',
        title: 'Natural Native Input (No Subs)',
        sub: 'Podcasts, Tech Talks & Accents',
        start: 5, span: 2, row: 1, grade: 3, level: 'طلاقة (B2)',
        subtopics: [
          'Listening to Full Podcasts at 1x Speed (No Subtitles)',
          'Tech YouTube Channels (Node/React) Without Subtitles',
          'Understanding Both American & British Accents',
          'Summarizing a 10-Min Talk Orally in Your Own Words'
        ],
        project: 'متابعة 20 دقيقة يومياً من بودكاست أو قنوات برمجة بدون ترجمة نهائياً.',
        resources: [
          { name: 'British Council LearnEnglish Podcasts', tag: 'بودكاست متدرج مجاني', url: 'https://learnenglish.britishcouncil.org/' },
          { name: 'YouGlish (Real Native Clips)', tag: 'سماع أي كلمة في آلاف الفيديوهات', url: 'https://youglish.com/' }
        ]
      }
    ]
  },
  {
    id: 'mob',
    title: 'SPEAKING',
    sub: 'Pronunciation & Fluency',
    blocks: [
      {
        id: 'eng-s-1',
        title: 'Sounds, Mouth Position & Shadowing',
        sub: 'Speechling & ELSA Speak',
        start: 1, span: 2, row: 1, grade: 1, level: 'أساسي (A1-A2)',
        subtopics: [
          'Fixing Tricky Sounds for Arabs (p/b, f/v, th, r)',
          'Short vs Long Vowels (ship/sheep, live/leave)',
          'Word Stress & Syllable Rhythm',
          'Speechling Free Voice Comparison with Natives',
          '10-Min Daily Shadowing Technique'
        ],
        project: 'تسجيل 20 جملة يومياً على Speechling ومقارنتها بالمتحدث الأصلي.',
        resources: [
          { name: 'Speechling (Free Tier)', tag: 'مقارنة نطقك بالمتحدث الأصلي مجاناً', url: 'https://speechling.com/' },
          { name: 'ELSA Speak', tag: 'تصحيح مخارج الحروف', url: 'https://elsaspeak.com/' },
          { name: 'Rachel’s English (YouTube)', tag: 'أقوى شرح لمخارج الحروف الأمريكية', url: 'https://www.youtube.com/@rachelsenglish' }
        ]
      },
      {
        id: 'eng-s-2',
        title: 'Intonation & Daily Self-Talk',
        sub: 'Voice Notes & Everyday Topics',
        start: 2, span: 2, row: 2, grade: 2, level: 'أساسي (A2-B1)',
        subtopics: [
          'Sentence Stress & Rising/Falling Intonation',
          'Introducing Yourself, Background & Goals Clearly',
          'Talking About Your Day (Past, Present & Plans)',
          'Recording a 2-Minute Daily Voice Note & Reviewing It'
        ],
        project: 'تسجيل فويس نوت دقيقتين كل يوم تحكي فيه يومك بالإنجليزي.',
        resources: [
          { name: 'Speak English With Vanessa (YouTube)', tag: 'محادثات يومية طبيعية', url: 'https://www.youtube.com/@SpeakEnglishWithVanessa' },
          { name: 'YouGlish Pronunciation Search', tag: 'نطق الكلمات داخل جمل حقيقية', url: 'https://youglish.com/' }
        ]
      },
      {
        id: 'eng-s-3',
        title: 'AI Voice Roleplay & Fluency',
        sub: '15-Min Daily Speaking & Fixes',
        start: 3, span: 2, row: 1, grade: 2, level: 'متوسط (B1)',
        subtopics: [
          'Daily 15-Min AI Voice Mode Conversation',
          'Real-Life Roleplays (Work, Travel, Restaurant, Meetings)',
          'Asking AI for Instant Corrections & More Natural Phrasing',
          'Thinking Directly in English Without Arabic Translation'
        ],
        project: 'جلسة 15 دقيقة يومياً مع AI Voice Mode لمدة 30 يوم متواصل.',
        resources: [
          { name: 'British Council Speaking Practice', tag: 'مواقف ومحادثات عملية', url: 'https://learnenglish.britishcouncil.org/skills/speaking' }
        ]
      },
      {
        id: 'eng-s-4',
        title: 'Live Voice Rooms & Tech Interviews',
        sub: 'Free4Talk & Project Demos',
        start: 5, span: 2, row: 2, grade: 3, level: 'طلاقة (B2)',
        subtopics: [
          'Joining Free4Talk Voice Rooms (B1/B2 Level) Daily',
          'Explaining Your MERN & Mobile Projects Clearly in English',
          'Answering Common HR & Behavioral Interview Questions',
          'Speaking 5 Minutes Non-Stop on Any Tech or Life Topic'
        ],
        project: 'المشاركة في 30 جلسة Free4Talk + محاكاة مقابلة عمل كاملة بالإنجليزية.',
        resources: [
          { name: 'Free4Talk Voice Rooms', tag: 'غرف محادثة صوتية حية مجانية', url: 'https://www.free4talk.com/' },
          { name: 'English with Lucy (YouTube)', tag: 'مفردات وطلاقة متقدمة', url: 'https://www.youtube.com/@EnglishwithLucy' }
        ]
      }
    ]
  },
  {
    id: 'db',
    title: 'READING & VOCAB',
    sub: 'Oxford 3000/5000 & Articles',
    blocks: [
      {
        id: 'eng-r-1',
        title: 'Oxford 3000 & Graded Readers',
        sub: 'News in Levels & ReadToSpeak',
        start: 1, span: 2, row: 1, grade: 1, level: 'أساسي (A1-A2)',
        subtopics: [
          'News in Levels — Level 1 (2 Articles Daily + Audio)',
          'ReadToSpeak Graded Audiobooks (A1/A2 Synced Text)',
          'Learning 10 Oxford 3000 Words Daily in Full Sentences',
          'Reading Aloud to Connect Spelling with Pronunciation',
          'Guessing Meaning from Context Before Translating'
        ],
        project: 'قراءة كتابين متدرجين على ReadToSpeak + حفظ أول 600 كلمة Oxford 3000.',
        resources: [
          { name: 'Oxford 3000 & 5000 Word List', tag: 'أهم كلمات الإنجليزية مرتبة بالمستوى', url: 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000' },
          { name: 'ReadToSpeak Graded Books', tag: 'كتب مسموعة متدرجة بنص متزامن', url: 'https://readtospeakbooks.com/a2' },
          { name: 'News in Levels', tag: 'أخبار يومية بـ 3 مستويات', url: 'https://www.newsinlevels.com/' }
        ]
      },
      {
        id: 'eng-r-2',
        title: 'Adaptive Reading & Phrasal Verbs',
        sub: 'ReadTheory & Test-English Vocab',
        start: 3, span: 2, row: 1, grade: 2, level: 'متوسط (B1)',
        subtopics: [
          'ReadTheory Adaptive Comprehension (2 Passages/Day)',
          'Test-English A2/B1 Interactive Vocabulary Exercises',
          'Top 100 Everyday Phrasal Verbs (catch up, figure out, look into)',
          'Common Collocations (make a decision, do research, take time)'
        ],
        project: 'رفع مستواك في ReadTheory لـ Grade 7+ وإتقان 100 Phrasal Verb.',
        resources: [
          { name: 'ReadTheory', tag: 'تمارين قراءة تتكيف مع مستواك', url: 'https://readtheory.org/' },
          { name: 'Test-English Vocabulary', tag: 'تمارين مفردات تفاعلية A1-B2', url: 'https://test-english.com/vocabulary/' }
        ]
      },
      {
        id: 'eng-r-3',
        title: 'Tech Docs, Blogs & Oxford 5000',
        sub: 'Unadapted Reading & Idioms',
        start: 5, span: 2, row: 1, grade: 3, level: 'طلاقة (B2)',
        subtopics: [
          'Reading React, Node.js & Expo Docs Directly in English',
          'Reading Engineering Blogs Without Translating Sentences',
          'Workplace & Tech Idioms (on the same page, bottleneck, trade-off)',
          'Expanding Active Vocabulary with Oxford 5000'
        ],
        project: 'قراءة مقال تقني كامل يومياً واستخراج 5 تعبيرات جديدة منه.',
        resources: [
          { name: 'British Council B2 Reading', tag: 'مقالات وتمارين مستوى B2', url: 'https://learnenglish.britishcouncil.org/skills/reading' }
        ]
      }
    ]
  },
  {
    id: 'be',
    title: 'WRITING & GRAMMAR',
    sub: 'Test-English & Write & Improve',
    blocks: [
      {
        id: 'eng-w-1',
        title: 'Core Tenses & Sentence Structure',
        sub: 'SVO, Present/Past/Future, A1-A2',
        start: 1, span: 2, row: 1, grade: 1, level: 'أساسي (A1-A2)',
        subtopics: [
          'English Word Order (Subject + Verb + Object)',
          'Present Simple vs Present Continuous',
          'Past Simple vs Past Continuous',
          'Future Forms (will vs going to vs Present Continuous)',
          'Articles (a, an, the) & Prepositions (in, on, at)',
          'Writing 5 Personal Sentences Daily Using Today’s Rule'
        ],
        project: 'إتمام تمارين قواعد A1 وA2 بالكامل على Test-English.',
        resources: [
          { name: 'Test-English Grammar (A1-A2)', tag: 'أفضل تمارين قواعد تفاعلية', url: 'https://test-english.com/grammar-points/' },
          { name: 'British Council Grammar', tag: 'شرح وتمارين منظمة', url: 'https://learnenglish.britishcouncil.org/grammar' }
        ]
      },
      {
        id: 'eng-w-2',
        title: 'Intermediate Grammar & Paragraphs',
        sub: 'Perfect, Modals & Write & Improve',
        start: 3, span: 2, row: 1, grade: 2, level: 'متوسط (B1)',
        subtopics: [
          'Present Perfect vs Past Simple (الأهم في المحادثات)',
          'Modal Verbs (can, could, should, must, might)',
          'Conditionals (Zero, First & Second Conditional)',
          'Relative Clauses (who, which, that) & Linking Words',
          'Writing Short Paragraphs on Cambridge Write & Improve'
        ],
        project: 'كتابة 15 فقرة على Cambridge Write & Improve والوصول لتقييم B1+.',
        resources: [
          { name: 'Cambridge Write & Improve', tag: 'تصحيح كتابة فوري بمقياس CEFR', url: 'https://writeandimprove.com/' },
          { name: 'Test-English B1 Grammar', tag: 'تمارين قواعد B1 تفاعلية', url: 'https://test-english.com/grammar-points/b1/' }
        ]
      },
      {
        id: 'eng-w-3',
        title: 'Work Emails, PRs & Grammarly',
        sub: 'Clear Professional Writing (B2)',
        start: 5, span: 2, row: 1, grade: 3, level: 'طلاقة (B2)',
        subtopics: [
          'Writing Clear Professional Emails & Slack/Team Messages',
          'Writing Clean GitHub READMEs, PR Descriptions & CV Bullets',
          'Summarizing Tech Articles in Your Own Words',
          'Tracking & Fixing Recurring Mistakes Using Grammarly'
        ],
        project: 'كتابة README احترافي لمشروعك الموحد + 10 إيميلات عمل مصححة.',
        resources: [
          { name: 'Grammarly', tag: 'مراجعة الأسلوب والأخطاء المتكررة', url: 'https://www.grammarly.com/' },
          { name: 'British Council Business Writing', tag: 'كتابة إيميلات وتقارير عمل', url: 'https://learnenglish.britishcouncil.org/skills/writing' }
        ]
      }
    ]
  }
];

export const ALL_ENGLISH_BLOCKS = ENGLISH_LANES.flatMap((l) =>
  l.blocks.map((b) => ({ ...b, laneId: l.id, laneTitle: l.title, laneSub: l.sub }))
);

const ENGLISH_LESSON_ROUTES = [
  [/DailyDictation/i, 'https://dailydictation.com/'],
  [/Listen A Minute/i, 'https://listenaminute.com/'],
  [/BBC 6 Minute/i, 'https://www.bbc.co.uk/learningenglish/'],
  [/Randall/i, 'https://www.esl-lab.com/'],
  [/LingoClip/i, 'https://lingoclip.app/en'],
  [/Linking|Reductions|Connected Speech/i, 'https://www.youtube.com/@rachelsenglish'],
  [/Speechling/i, 'https://speechling.com/'],
  [/ELSA|Tricky Sounds|Vowels|Word Stress|Shadowing/i, 'https://www.youtube.com/@rachelsenglish'],
  [/YouGlish|Accents/i, 'https://youglish.com/'],
  [/Free4Talk/i, 'https://www.free4talk.com/'],
  [/News in Levels/i, 'https://www.newsinlevels.com/'],
  [/ReadToSpeak/i, 'https://readtospeakbooks.com/a2'],
  [/Oxford 3000|Oxford 5000/i, 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000'],
  [/ReadTheory/i, 'https://readtheory.org/'],
  [/Test-English.*Vocabulary|Phrasal Verbs|Collocations/i, 'https://test-english.com/vocabulary/'],
  [/Word Order|Present Simple|Past Simple|Future Forms|Articles|Prepositions/i, 'https://test-english.com/grammar-points/a1/'],
  [/Present Perfect|Modal Verbs|Conditionals|Relative Clauses/i, 'https://test-english.com/grammar-points/b1/'],
  [/Write & Improve/i, 'https://writeandimprove.com/'],
  [/Grammarly/i, 'https://www.grammarly.com/'],
  [/British Council|Podcasts|Emails|Speaking/i, 'https://learnenglish.britishcouncil.org/']
];

export function getEnglishLessonUrl(block, topic) {
  for (const [re, url] of ENGLISH_LESSON_ROUTES) {
    if (re.test(topic)) return url;
  }
  return (block.resources && block.resources[0]?.url) || 'https://learnenglish.britishcouncil.org/';
}
