export const PILLARS = [
    {
      id: 'deen',
      title: 'العبادة والقرب من الله',
      subtitle: 'كل فرض وذكر وورد كـ مهمة مستقلة يومياً',
      tasks: [
        { id: 'd-fajr', title: 'صلاة الفجر في وقتها', tip: 'فرض', desc: 'أداء صلاة الفجر في وقتها وبداية اليوم بالبركة.' },
        { id: 'd-dhuhr', title: 'صلاة الظهر في وقتها', tip: 'فرض', desc: 'أداء صلاة الظهر في وقتها.' },
        { id: 'd-asr', title: 'صلاة العصر في وقتها', tip: 'فرض', desc: 'أداء صلاة العصر في وقتها.' },
        { id: 'd-maghrib', title: 'صلاة المغرب في وقتها', tip: 'فرض', desc: 'أداء صلاة المغرب في وقتها.' },
        { id: 'd-isha', title: 'صلاة العشاء في وقتها', tip: 'فرض', desc: 'أداء صلاة العشاء في وقتها.' },
        { id: 'd-azkar-am', title: 'أذكار الصباح', tip: '5 د', desc: 'قراءة أذكار الصباح بعد الفجر أو قبل الشغل.', linkLabel: 'حصن المسلم', url: 'https://sunnah.com/hisn' },
        { id: 'd-azkar-pm', title: 'أذكار المساء', tip: '5 د', desc: 'قراءة أذكار المساء بعد العصر أو المغرب.', linkLabel: 'حصن المسلم', url: 'https://sunnah.com/hisn' },
        { id: 'd-azkar-sleep', title: 'أذكار النوم + الوتر', tip: '5 د', desc: 'ختام اليوم بركعة وتر وأذكار النوم.' },
        { id: 'd-quran', title: 'ورد القرآن اليومي (5 إلى 10 صفحات)', tip: '15 د', desc: 'قراءة ثابتة يومياً بدون انقطاع مع فهم معنى صفحة واحدة.', linkLabel: 'Quran.com', url: 'https://quran.com/' }
      ]
    },
    {
      id: 'english',
      title: 'اللغة الإنجليزية اليومية',
      subtitle: 'كل مهارة في مهمة منفصلة (استماع، نطق، قراءة، كلمات، تحدث/كتابة)',
      tasks: [
        { id: 'e-dict', title: 'إملاء واستماع يومي (DailyDictation / LingoClip)', tip: '15 د', desc: 'تدريب الأذن بالكتابة وراء الصوت يومياً.', linkLabel: 'DailyDictation', url: 'https://dailydictation.com/' },
        { id: 'e-shadow', title: 'نطق وShadowing (Speechling / ELSA)', tip: '15 د', desc: 'تسجيل صوتك ومقارنته بنطق المتحدث الأصلي وتقليده.', linkLabel: 'Speechling', url: 'https://speechling.com/' },
        { id: 'e-read', title: 'قراءة وتمارين تفاعلية (Test-English / ReadToSpeak)', tip: '10 د', desc: 'قراءة قطعة متدرجة أو حل تمرين قواعد/استيعاب.', linkLabel: 'Test-English', url: 'https://test-english.com/' },
        { id: 'e-vocab', title: 'حفظ 10 كلمات جديدة في جمل (Oxford 3000/5000)', tip: '10 د', desc: 'اختيار 10 كلمات شائعة وكتابة جملة شخصية لكل كلمة.', linkLabel: 'Oxford 3000', url: 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000' },
        { id: 'e-speak', title: 'تحدث أو كتابة قصيرة (AI Voice / Free4Talk / Write & Improve)', tip: '15 د', desc: 'ممارسة إنتاج اللغة فعلياً بالتحدث أو كتابة فقرة وتصحيحها.', linkLabel: 'Free4Talk', url: 'https://www.free4talk.com/' }
      ]
    },
    {
      id: 'node',
      title: 'احتراف Node.js (Backend Engineering)',
      subtitle: 'تقسيم جلسة الـ Backend إلى 3 خطوات يومية واضحة',
      tasks: [
        { id: 'n-concept', title: 'مذاكرة مفهوم اليوم (Node.js / Full Stack Open)', tip: '30 د', desc: 'درس أو مقال واحد فقط في موضوع الأسبوع الحالي.', linkLabel: 'Full Stack Open', url: 'https://fullstackopen.com/en/' },
        { id: 'n-build', title: 'كتابة كود عملي على المشروع الموحد (Commit يومي)', tip: '45 د', desc: 'بناء Endpoint أو Feature أو Test ورفعه على GitHub.', linkLabel: 'Node.js Learn', url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs' },
        { id: 'n-drill', title: 'تمرين قواعد بيانات أو TypeScript (PGExercises / Exercism)', tip: '15 د', desc: 'حل مسألة SQL أو TypeScript يومياً لتثبيت المهارة.', linkLabel: 'PGExercises', url: 'https://pgexercises.com/' }
      ]
    },
    {
      id: 'frontend',
      title: 'تطوير React (Web) وReact Native (Mobile)',
      subtitle: 'فصل القراءة التقنية عن تطبيق الويب وتطبيق الموبايل',
      tasks: [
        { id: 'f-read', title: 'مقال تقني أو تحدي (Josh Comeau / TkDodo / TypeHero)', tip: '20 د', desc: 'فهم أعمق للأداء، State Management، أو TypeScript.', linkLabel: 'TypeHero', url: 'https://typehero.dev/' },
        { id: 'f-web', title: 'تطبيق عملي على الويب (React 19 / Next.js)', tip: '25 د', desc: 'تطوير شاشة، تحسين Render، أو كتابة اختبار Vitest/RTL.', linkLabel: 'React Docs', url: 'https://react.dev/' },
        { id: 'f-mobile', title: 'تطبيق عملي على الموبايل (React Native / Expo)', tip: '25 د', desc: 'بناء شاشة أو حركة Reanimated أو ربط API على Expo.', linkLabel: 'Expo Docs', url: 'https://docs.expo.dev/' }
      ]
    },
    {
      id: 'typing',
      title: 'سرعة الكتابة على الكيبورد (عربي + إنجليزي)',
      subtitle: 'تمرين منفصل لكل لغة بدون النظر للكيبورد',
      hasWpmLogger: true,
      tasks: [
        { id: 't-en', title: 'تمرين كيبورد إنجليزي بدون نظر (Keybr / Monkeytype)', tip: '10 د', desc: 'تركيز على الدقة فوق 95% ثم زيادة السرعة.', linkLabel: 'Keybr', url: 'https://www.keybr.com/' },
        { id: 't-ar', title: 'تمرين كيبورد عربي بدون نظر (TypingClub / Monkeytype AR)', tip: '10 د', desc: 'تدريب توزيع الأصابع على لوحة Arabic 101.', linkLabel: 'TypingClub AR', url: 'https://www.edclub.com/sportal/program-41.game' },
        { id: 't-code', title: 'تمرين رموز الكود (Typing.io / Monkeytype Punctuation)', tip: '5 د', desc: 'تسريع كتابة الأقواس والرموز البرمجية في JS/TS.', linkLabel: 'Typing.io', url: 'https://typing.io/' }
      ]
    }
  ];

export const WEEKS = [
    {
      range: 'الشهر الأول (أسبوع 1–4)',
      phase: 'التأسيس وبناء العادة',
      items: [
        ['العبادة:', 'تثبيت الصلوات الخمس في وقتها + الأذكار + 5 إلى 7 صفحات قرآن يومياً.'],
        ['الإنجليزي:', 'British Council (A1/A2) + DailyDictation + ELSA Speak + Oxford 3000.'],
        ['Node.js:', 'Node Core، Event Loop، Streams، ثم Express + TypeScript + Zod + Pino.'],
        ['React & RN:', 'React Render Performance + Advanced TypeScript + Next.js App Router.'],
        ['الكيبورد:', 'Keybr EN + TypingClub Arabic (تعلم صف الارتكاز بدون نظر).']
      ]
    },
    {
      range: 'الشهر الثاني (أسبوع 5–8)',
      phase: 'البيانات والأذن والاختبار',
      items: [
        ['العبادة:', '10 صفحات قرآن يومياً (نصف جزء) مع تفسير ميسر.'],
        ['الإنجليزي:', 'Shadowing (Rachel’s English) + News in Levels + BBC 6 Minute English.'],
        ['Node.js:', 'PostgreSQL (Indexes, Transactions) + Prisma/Drizzle + JWT Refresh Rotation + RBAC.'],
        ['React & RN:', 'Server Components، TanStack Query (TkDodo)، Vitest + RTL + Playwright E2E.'],
        ['الكيبورد:', 'Monkeytype EN (1k + Punctuation للكود) + Keybr/Monkeytype Arabic.']
      ]
    },
    {
      range: 'الشهر الثالث (أسبوع 9–12)',
      phase: 'التوسع والكلام المتصل',
      items: [
        ['العبادة:', 'تثبيت السنن الرواتب مع ورد الـ 10 صفحات والأذكار.'],
        ['الإنجليزي:', 'LyricsTraining + ReadTheory + Cambridge Write & Improve + AI Voice Mode.'],
        ['Node.js:', 'Redis Caching + BullMQ Queues + WebSockets/SSE + Security & Rate Limiting.'],
        ['React & RN:', 'React Native Reanimated 60fps + Gesture Handler + FlashList.'],
        ['الكيبورد (إتمام):', 'Quotes عربي وإنجليزي — الوصول لـ 65–80 WPM EN و45–60 WPM AR.']
      ]
    },
    {
      range: 'الشهر الرابع (أسبوع 13–16)',
      phase: 'إتقان Node.js والـ Production',
      items: [
        ['العبادة:', '10 إلى 15 صفحة قرآن يومياً + الوتر قبل النوم.'],
        ['الإنجليزي:', 'غرف Free4Talk الصوتية يومياً + Grammarly + بودكاست طبيعي.'],
        ['Node.js (إتمام):', 'Vitest + Supertest Integration Tests + Docker + CI/CD + System Design (Hussein Nasser).'],
        ['React & RN:', 'Offline-First Sync + Push Notifications + Deep Linking + Expo Dev Builds.'],
        ['الكيبورد:', 'حفاظ تلقائي على السرعة من كتابة الكود والمقالات اليومية.']
      ]
    },
    {
      range: 'الشهر الخامس (أسبوع 17–20)',
      phase: 'إطلاق المشروع الموحد',
      items: [
        ['العبادة:', '15 إلى 20 صفحة قرآن يومياً + تدبر يومي.'],
        ['الإنجليزي:', 'مذاكرة كل المصادر التقنية بالإنجليزية بدون ترجمة + شرح مشاريعك بصوتك.'],
        ['Node.js:', 'صيانة وتحسين أداء الـ API في المشروع الموحد تحت ضغط حقيقي.'],
        ['React & RN (إتمام):', 'إطلاق المشروع الموحد (Next.js Web + React Native App + Node.js API).']
      ]
    },
    {
      range: 'الشهر السادس (أسبوع 21–24)',
      phase: 'الطلاقة العملية والجاهزية للسوق',
      items: [
        ['العبادة:', 'أسلوب حياة دائم راسخ (3 إلى 6 ختمات خلال الـ 6 شهور).'],
        ['الإنجليزي (إتمام B2):', 'Free4Talk نقاشات مفتوحة + Podcasts بدون Subtitles + Mock Interviews.'],
        ['المسار المهني:', 'تحديث الـ CV والبورتفوليو بالمشروع الموحد والتقديم على فرص Full-Stack / Senior-leaning.']
      ]
    }
  ];

export const RESOURCES = [
    {
      id: 'english',
      title: 'منصات التدريب التفاعلي وقنوات الإنجليزي',
      items: [
        { name: 'Test-English (A1 to B2)', note: 'تمارين تفاعلية ممتازة للقواعد والمفردات والاستماع والقراءة', url: 'https://test-english.com/' },
        { name: 'British Council & BBC Learning English', note: 'مناهج منظمة ومجانية بالكامل من A1 إلى C1', url: 'https://learnenglish.britishcouncil.org/' },
        { name: 'DailyDictation & Listen A Minute', note: 'أقوى تدريب يومي للأذن والإملاء (قصص + دقيقة استماع)', url: 'https://dailydictation.com/' },
        { name: 'Speechling (Free Tier)', note: 'Shadowing ومقارنة صوتك بمتحدث أصلي مجاناً', url: 'https://speechling.com/' },
        { name: 'LingoClip (LyricsTraining)', note: 'تدريب الكلام المتصل والإيقاع السريع', url: 'https://lingoclip.app/en' },
        { name: 'ReadToSpeak Books & YouGlish', note: 'كتب صوتية متدرجة بنص متزامن + نطق أي كلمة في فيديوهات', url: 'https://readtospeakbooks.com/a2' },
        { name: 'Cambridge Write & Improve + Free4Talk', note: 'تصحيح كتابة فوري بمقياس CEFR + غرف محادثة صوتية', url: 'https://writeandimprove.com/' },
        { name: 'Rachel’s English & English with Lucy', note: 'أفضل قنوات يوتيوب للنطق الأمريكي والقواعد', url: 'https://www.youtube.com/@rachelsenglish' }
      ]
    },
    {
      id: 'node',
      title: 'منصات التدريب العملي لـ Node.js & Backend',
      items: [
        { name: 'Full Stack Open (Helsinki Univ.)', note: 'أقوى كورس جامعي عملي مجاني: Node, Express, TS, Testing, Docker', url: 'https://fullstackopen.com/en/' },
        { name: 'The Odin Project — NodeJS', note: 'مسار عملي مبني على المشاريع من الصفر للإنتاج', url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs' },
        { name: 'SQLBolt & PGExercises', note: 'تمارين SQL وPostgreSQL تفاعلية داخل المتصفح', url: 'https://pgexercises.com/' },
        { name: 'Exercism — TypeScript Track', note: 'تحديات TypeScript عملية مع مراجعة وتدرج', url: 'https://exercism.org/tracks/typescript' },
        { name: 'Hussein Nasser (YouTube)', note: 'أعمق شرح لـ Backend Engineering وDB وSystem Design', url: 'https://www.youtube.com/@hnasr' },
        { name: 'Node.js Learn & Best Practices', note: 'التوثيق الرسمي + دليل الإنتاج والأمان الأشهر', url: 'https://github.com/goldbergyoni/nodebestpractices' },
        { name: 'أحدث كورسات Node.js + TS عربي (آخر سنة)', note: 'نتائج YouTube مفلترة تلقائياً لأحدث شروحات Node.js وExpress', url: 'https://www.youtube.com/results?search_query=Node.js+Express+TypeScript+%D9%83%D9%88%D8%B1%D8%B3+%D8%B9%D8%B1%D8%A8%D9%8A&sp=EgIIBQ%3D%3D' },
        { name: 'Yehia Tech & codeZone (عربي حديث)', note: 'تطبيقات Backend عملية، JWT، قواعد بيانات، وDeploy', url: 'https://www.youtube.com/@yehiatech' },
        { name: 'Metwally Labs — أحمد متولي (عربي)', note: 'هندسة Backend بعمق، Node.js Internals، Docker، وSystem Design', url: 'https://www.youtube.com/@MetwallyLabs' }
      ]
    },
    {
      id: 'frontend',
      title: 'منصات التحديات ومقالات React & React Native',
      items: [
        { name: 'TypeHero & Total TypeScript', note: 'تحديات TypeScript تفاعلية مباشرة في المتصفح', url: 'https://typehero.dev/' },
        { name: 'BigFrontEnd.dev (BFE.dev)', note: 'مسائل React وJavaScript حقيقية بمستوى المقابلات', url: 'https://bigfrontend.dev/' },
        { name: 'React Native Express & Expo Snack', note: 'دليل تفاعلي وتجربة كود React Native فوراً', url: 'https://www.reactnativeexpress.com/' },
        { name: 'web.dev Learn (Google)', note: 'مسارات تفاعلية للأداء والـ Accessibility وCSS', url: 'https://web.dev/learn' },
        { name: 'Josh W. Comeau & Kent C. Dodds', note: 'أقوى مقالات لفهم React Re-renders والاختبارات', url: 'https://www.joshwcomeau.com/' },
        { name: 'TkDodo + Jack Herrington + Simon Grimm', note: 'مرجع TanStack Query وReact المتقدم وReact Native', url: 'https://tkdodo.eu/blog' },
        { name: 'أحدث شروحات Next.js 15/16 وReact 19 (عربي)', note: 'مفلترة لآخر سنة: App Router، Server Actions، وReact 19 Hooks', url: 'https://www.youtube.com/results?search_query=Next.js+15+React+19+%D9%83%D9%88%D8%B1%D8%B3+%D8%B9%D8%B1%D8%A8%D9%8A&sp=EgIIBQ%3D%3D' },
        { name: 'أحدث كورسات React Native & Expo (عربي)', note: 'مفلترة لآخر سنة: Expo SDK الحديثة، Expo Router، ومشاريع عملية', url: 'https://www.youtube.com/results?search_query=React+Native+Expo+%D9%83%D9%88%D8%B1%D8%B3+%D8%B9%D8%B1%D8%A8%D9%8A&sp=EgIIBQ%3D%3D' },
        { name: 'Youssef Abbas & CodeX Arabic (عربي حديث)', note: 'كورسات ومشاريع Full-Stack حديثة بـ Next.js وReact Native', url: 'https://www.youtube.com/@YoussefAbbasDev' }
      ]
    },
    {
      id: 'typing',
      title: 'منصات الكيبورد (عربي + إنجليزي + كود) والعبادة',
      items: [
        { name: 'TypingClub — تحدي الطباعة العربي', note: 'تأسيس أصابع الكيبورد العربي (Arabic 101)', url: 'https://www.edclub.com/sportal/program-41.game' },
        { name: 'Keybr & Monkeytype', note: 'تدريب ذكي عربي وإنجليزي + رموز البرمجة', url: 'https://monkeytype.com/' },
        { name: 'Typing.io (Code Typing)', note: 'تمرين سرعة كتابة كود JavaScript وTypeScript حقيقي', url: 'https://typing.io/' },
        { name: 'Quran.com & Tarteel AI', note: 'قراءة وتفسير القرآن + تسميع ومراجعة ذكية بالصوت', url: 'https://www.tarteel.ai/' },
        { name: 'حصن المسلم (Sunnah.com)', note: 'أذكار الصباح والمساء والنوم بالعربي والإنجليزي', url: 'https://sunnah.com/hisn' }
      ]
    }
  ];

export const ALL_TASKS = PILLARS.flatMap((p) => p.tasks);
