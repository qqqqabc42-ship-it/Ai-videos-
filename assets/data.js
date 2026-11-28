/* =========================================================
   محتوى الموقع  |  Site content
   عدّل الأخبار والمباريات والترتيب من هنا.
   كل نص له نسخة عربي (ar) ونسخة إنجليزي (en).
   المحتوى الحالي تجريبي — استبدله بأخبار الصفحة.
   ========================================================= */
window.SITE_DATA = {

  // روابط صفحاتك على السوشيال ميديا
  social: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
    youtube: "#"
  },

  // ألوان الفرق (تُستخدم في الشعارات والرسومات)
  teams: {
    ahly:     { ar: "الأهلي", en: "Al Ahly", c: "#c8102e", c2: "#ffffff" },
    zamalek:  { ar: "الزمالك", en: "Zamalek", c: "#ffffff", c2: "#d71920" },
    pyramids: { ar: "بيراميدز", en: "Pyramids", c: "#1d3a8a", c2: "#8fc4ff" },
    masry:    { ar: "المصري", en: "Al Masry", c: "#0f8a3c", c2: "#ffffff" },
    ismaily:  { ar: "الإسماعيلي", en: "Ismaily", c: "#ffd200", c2: "#0d5c2e" },
    future:   { ar: "مودرن سبورت", en: "Modern Sport", c: "#111111", c2: "#f5b400" },
    smouha:   { ar: "سموحة", en: "Smouha", c: "#2d5fd3", c2: "#ffffff" },
    enppi:    { ar: "إنبي", en: "ENPPI", c: "#e8731a", c2: "#ffffff" },
    liverpool:{ ar: "ليفربول", en: "Liverpool", c: "#c8102e", c2: "#f6eb61" },
    arsenal:  { ar: "آرسنال", en: "Arsenal", c: "#ef0107", c2: "#ffffff" },
    city:     { ar: "مانشستر سيتي", en: "Man City", c: "#6cabdd", c2: "#1c2c5b" },
    chelsea:  { ar: "تشيلسي", en: "Chelsea", c: "#034694", c2: "#ffffff" },
    villa:    { ar: "أستون فيلا", en: "Aston Villa", c: "#670e36", c2: "#95bfe5" },
    spurs:    { ar: "توتنهام", en: "Tottenham", c: "#ffffff", c2: "#132257" },
    real:     { ar: "ريال مدريد", en: "Real Madrid", c: "#ffffff", c2: "#febe10" },
    barca:    { ar: "برشلونة", en: "Barcelona", c: "#a50044", c2: "#004d98" },
    egypt:    { ar: "منتخب مصر", en: "Egypt", c: "#ce1126", c2: "#ffffff" }
  },

  categories: [
    { id: "all", ar: "الكل", en: "All" },
    { id: "egypt", ar: "الكورة المصرية", en: "Egyptian football" },
    { id: "world", ar: "الكورة العالمية", en: "World football" },
    { id: "national", ar: "المنتخب", en: "National team" },
    { id: "transfers", ar: "انتقالات", en: "Transfers" },
    { id: "analysis", ar: "تحليل", en: "Analysis" }
  ],

  // art.k: jersey | ball | cup     art.team: مفتاح الفريق للألوان     art.n: رقم القميص
  news: [
    {
      id: 1, cat: "egypt", featured: true, art: { k: "jersey", team: "ahly", n: "10" },
      ago: { ar: "منذ 20 دقيقة", en: "20 min ago" },
      title: { ar: "الأهلي يرفع درجة الاستعداد قبل القمة أمام الزمالك", en: "Al Ahly step up preparations ahead of the derby against Zamalek" },
      excerpt: { ar: "الجهاز الفني يركز على الكرات الثابتة والتحولات السريعة في آخر حصص الإعداد قبل مواجهة الموسم.", en: "The coaching staff focus on set pieces and fast transitions in the final sessions before the game of the season." },
      body: {
        ar: ["دخل الأهلي المرحلة الأخيرة من الاستعداد لقمة الدوري، حيث خصص الجهاز الفني حصة كاملة للكرات الثابتة بعد أن جاءت منها نسبة كبيرة من أهداف الفريق هذا الموسم.", "ويعمل المدرب على تجهيز أكثر من خطة للتعامل مع ضغط الزمالك في وسط الملعب، مع الاعتماد على سرعة الأطراف في التحول من الدفاع للهجوم.", "ومن المنتظر أن يحسم الجهاز الفني التشكيل النهائي بعد المران الأخير، مع متابعة حالة لاعبين اثنين عادا من إصابات خفيفة."],
        en: ["Al Ahly have entered the final stage of their derby build-up, with the coaching staff devoting a full session to set pieces, the source of a large share of the team's goals this season.", "The coach is preparing more than one plan to cope with Zamalek's midfield press, relying on quick wide players to turn defence into attack.", "The final line-up is expected to be settled after the last session, with two players returning from minor injuries being monitored."]
      }
    },
    {
      id: 2, cat: "egypt", art: { k: "jersey", team: "zamalek", n: "7" },
      ago: { ar: "منذ ساعة", en: "1 hour ago" },
      title: { ar: "الزمالك يطمئن على مصابيه قبل المواجهة الكبيرة", en: "Zamalek get positive injury news before the big clash" },
      excerpt: { ar: "الفحوصات الطبية تكشف جاهزية أغلب العناصر الأساسية، وتدريبات تأهيلية لثنائي الوسط.", en: "Medical checks show most first-team players are fit, with two midfielders on rehab work." },
      body: {
        ar: ["تلقى الزمالك أخبارًا مطمئنة بعد الفحوصات الطبية الأخيرة، حيث أصبح أغلب اللاعبين الأساسيين جاهزين للمشاركة في المباراة المقبلة.", "ويواصل ثنائي خط الوسط برنامجًا تأهيليًا خاصًا، على أن يقرر الجهاز الطبي موقفهما النهائي قبل المباراة بيوم."],
        en: ["Zamalek received encouraging news after the latest medical checks, with most first-choice players now available for the next match.", "Two midfielders continue a special rehab programme, and the medical staff will decide on their availability the day before the game."]
      }
    },
    {
      id: 3, cat: "world", art: { k: "ball", team: "liverpool" },
      ago: { ar: "منذ ساعتين", en: "2 hours ago" },
      title: { ar: "سباق البريميرليج يشتعل: ثلاث فرق في أربع نقاط", en: "Premier League race heats up: three teams within four points" },
      excerpt: { ar: "المنافسة على القمة تتقارب مع اقتراب جدول المباريات المزدحم في ديسمبر.", en: "The title fight tightens as the busy December schedule approaches." },
      body: {
        ar: ["أصبح سباق الدوري الإنجليزي أكثر إثارة بعد أن تقلص الفارق بين أصحاب المراكز الثلاثة الأولى إلى أربع نقاط فقط.", "ويرى المحللون أن شهر ديسمبر بمبارياته المتلاحقة سيكون الاختبار الحقيقي لعمق تشكيلة كل فريق."],
        en: ["The Premier League race has become even more exciting, with only four points now separating the top three.", "Analysts believe December, with its packed fixture list, will be the real test of each squad's depth."]
      }
    },
    {
      id: 4, cat: "national", art: { k: "jersey", team: "egypt", n: "11" },
      ago: { ar: "منذ 3 ساعات", en: "3 hours ago" },
      title: { ar: "الجهاز الفني للمنتخب يتابع المحترفين قبل المعسكر القادم", en: "Egypt's coaching staff track overseas players before the next camp" },
      excerpt: { ar: "تقارير فنية أسبوعية عن مستوى اللاعبين في أوروبا والخليج تمهيدًا لاختيار القائمة.", en: "Weekly reports on players in Europe and the Gulf ahead of the squad announcement." },
      body: {
        ar: ["يعتمد الجهاز الفني لمنتخب مصر على تقارير أسبوعية لمتابعة مستوى اللاعبين المحترفين في الدوريات الأوروبية والخليجية.", "ومن المنتظر الإعلان عن القائمة قبل المعسكر بأسبوعين، مع فتح الباب أمام بعض الوجوه الجديدة من الدوري المحلي."],
        en: ["Egypt's coaching staff rely on weekly reports to follow the form of players in European and Gulf leagues.", "The squad is expected to be announced two weeks before camp, with the door open to some new faces from the domestic league."]
      }
    },
    {
      id: 5, cat: "transfers", art: { k: "jersey", team: "pyramids", n: "9" },
      ago: { ar: "منذ 4 ساعات", en: "4 hours ago" },
      title: { ar: "بيراميدز يبحث عن مهاجم صريح في الانتقالات الشتوية", en: "Pyramids hunt for a centre-forward in the winter window" },
      excerpt: { ar: "الإدارة تدرس أكثر من اسم أفريقي، والقرار النهائي بيد المدير الفني.", en: "The board are studying several African options, with the final call left to the head coach." },
      body: {
        ar: ["تتحرك إدارة بيراميدز مبكرًا في سوق الانتقالات الشتوية بحثًا عن مهاجم صريح يدعم الخط الأمامي.", "وتضم القائمة المبدئية أكثر من اسم من الدوريات الأفريقية، على أن يحسم المدير الفني الاختيار بعد مراجعة الفيديوهات والتقارير."],
        en: ["Pyramids are moving early in the winter market in search of a centre-forward to strengthen the attack.", "The shortlist includes several names from African leagues, with the head coach to make the final choice after reviewing video and scouting reports."]
      }
    },
    {
      id: 6, cat: "world", art: { k: "jersey", team: "real", n: "5" },
      ago: { ar: "منذ 5 ساعات", en: "5 hours ago" },
      title: { ar: "قبل الكلاسيكو: كل ما تحتاج معرفته عن ريال مدريد وبرشلونة", en: "Clásico preview: everything you need to know about Real Madrid and Barcelona" },
      excerpt: { ar: "الأرقام والغيابات والمواجهات المباشرة في دليل سريع قبل أكبر مباراة في إسبانيا.", en: "Stats, absentees and head-to-head in a quick guide to Spain's biggest game." },
      body: {
        ar: ["يتجدد الموعد مع الكلاسيكو، وتدخل الفرقتان المباراة بطموحات مختلفة في جدول الترتيب.", "ونستعرض في هذا الدليل أبرز الأرقام، والغيابات المحتملة، وتاريخ المواجهات المباشرة بين الفريقين."],
        en: ["The Clásico is back, with the two sides entering the game with different ambitions in the table.", "In this guide we look at the key numbers, likely absentees and the head-to-head history between the clubs."]
      }
    },
    {
      id: 7, cat: "egypt", art: { k: "cup", team: "masry" },
      ago: { ar: "منذ 6 ساعات", en: "6 hours ago" },
      title: { ar: "المصري يخطف فوزًا ثمينًا خارج أرضه ويقفز في الترتيب", en: "Al Masry snatch a valuable away win and climb the table" },
      excerpt: { ar: "هدف في الدقائق الأخيرة يمنح الفريق البورسعيدي ثلاث نقاط مهمة.", en: "A late goal earns the Port Said side three important points." },
      body: {
        ar: ["حقق المصري فوزًا مهمًا خارج ملعبه بهدف جاء في الدقائق الأخيرة من المباراة.", "وبهذا الفوز يتقدم الفريق في جدول الترتيب ويقترب من مراكز المقدمة."],
        en: ["Al Masry earned an important away win thanks to a goal in the closing minutes.", "The result moves the team up the table and closer to the top places."]
      }
    },
    {
      id: 8, cat: "analysis", art: { k: "ball", team: "city" },
      ago: { ar: "أمس", en: "Yesterday" },
      title: { ar: "تحليل: لماذا تتفوق فرق الضغط العالي هذا الموسم؟", en: "Analysis: why high-pressing teams are thriving this season" },
      excerpt: { ar: "قراءة في الأرقام: استعادة الكرة في نصف ملعب المنافس أصبحت أقصر طريق للمرمى.", en: "A look at the numbers: winning the ball in the opponent's half is the shortest route to goal." },
      body: {
        ar: ["أصبح الضغط العالي سلاحًا أساسيًا لدى أغلب الفرق الكبرى، لأن استعادة الكرة قرب مرمى المنافس تختصر المسافة إلى الفرصة.", "لكن هذا الأسلوب يحتاج لياقة بدنية عالية وتنظيمًا دقيقًا، وإلا تحولت المساحات خلف الدفاع إلى نقطة ضعف."],
        en: ["High pressing has become a core weapon for most big teams, because winning the ball near the opponent's goal shortens the path to a chance.", "But the style demands high fitness and precise organisation; otherwise the space behind the defence becomes a weakness."]
      }
    },
    {
      id: 9, cat: "transfers", art: { k: "jersey", team: "barca", n: "8" },
      ago: { ar: "أمس", en: "Yesterday" },
      title: { ar: "أبرز 5 ملفات تنتظرها سوق انتقالات يناير", en: "Five storylines to watch in the January transfer window" },
      excerpt: { ar: "من تدعيم الدفاع إلى البحث عن هداف: هذه هي الملفات الأهم لدى الأندية الكبرى.", en: "From defensive reinforcements to the search for a striker: the key files for the big clubs." },
      body: {
        ar: ["تقترب سوق الانتقالات الشتوية، وتستعد الأندية لسد الثغرات التي ظهرت في النصف الأول من الموسم.", "ونرصد هنا أبرز خمسة ملفات ينتظر أن تشغل الأندية الكبرى في مصر وأوروبا خلال يناير."],
        en: ["The winter window is approaching and clubs are preparing to fix the gaps exposed in the first half of the season.", "Here are the five biggest storylines expected to occupy the top clubs in Egypt and Europe during January."]
      }
    }
  ],

  // day: -1 أمس | 0 اليوم | 1 غدًا    status: live | ft | soon
  matches: [
    { day: 0, comp: { ar: "الدوري المصري", en: "Egyptian League" }, home: "ahly", away: "zamalek", hs: null, as: null, status: "soon", time: "20:00" },
    { day: 0, comp: { ar: "الدوري المصري", en: "Egyptian League" }, home: "pyramids", away: "masry", hs: 1, as: 1, status: "live", min: "67'" },
    { day: 0, comp: { ar: "الدوري الإنجليزي", en: "Premier League" }, home: "liverpool", away: "arsenal", hs: 2, as: 1, status: "live", min: "54'" },
    { day: 0, comp: { ar: "الدوري الإنجليزي", en: "Premier League" }, home: "city", away: "chelsea", hs: 3, as: 0, status: "ft" },
    { day: 0, comp: { ar: "الدوري الإسباني", en: "La Liga" }, home: "real", away: "barca", hs: null, as: null, status: "soon", time: "22:00" },
    { day: -1, comp: { ar: "الدوري المصري", en: "Egyptian League" }, home: "smouha", away: "ismaily", hs: 2, as: 0, status: "ft" },
    { day: -1, comp: { ar: "الدوري المصري", en: "Egyptian League" }, home: "enppi", away: "future", hs: 1, as: 1, status: "ft" },
    { day: -1, comp: { ar: "الدوري الإنجليزي", en: "Premier League" }, home: "villa", away: "spurs", hs: 0, as: 2, status: "ft" },
    { day: 1, comp: { ar: "الدوري المصري", en: "Egyptian League" }, home: "masry", away: "smouha", hs: null, as: null, status: "soon", time: "17:00" },
    { day: 1, comp: { ar: "الدوري المصري", en: "Egyptian League" }, home: "ismaily", away: "enppi", hs: null, as: null, status: "soon", time: "19:30" },
    { day: 1, comp: { ar: "الدوري الإنجليزي", en: "Premier League" }, home: "arsenal", away: "city", hs: null, as: null, status: "soon", time: "18:30" }
  ],

  // p لعب, w فوز, d تعادل, l خسارة, gd فارق, pts نقاط
  tables: [
    { id: "egy", ar: "مصري", en: "Egypt", rows: [
      { team: "ahly", p: 12, w: 9, d: 2, l: 1, gd: 17, pts: 29 },
      { team: "pyramids", p: 12, w: 8, d: 3, l: 1, gd: 13, pts: 27 },
      { team: "zamalek", p: 12, w: 7, d: 4, l: 1, gd: 10, pts: 25 },
      { team: "masry", p: 12, w: 6, d: 4, l: 2, gd: 6, pts: 22 },
      { team: "smouha", p: 12, w: 5, d: 4, l: 3, gd: 3, pts: 19 },
      { team: "future", p: 12, w: 4, d: 5, l: 3, gd: 1, pts: 17 },
      { team: "enppi", p: 12, w: 3, d: 5, l: 4, gd: -2, pts: 14 },
      { team: "ismaily", p: 12, w: 2, d: 4, l: 6, gd: -8, pts: 10 }
    ]},
    { id: "epl", ar: "إنجليزي", en: "England", rows: [
      { team: "arsenal", p: 13, w: 9, d: 3, l: 1, gd: 18, pts: 30 },
      { team: "liverpool", p: 13, w: 9, d: 1, l: 3, gd: 12, pts: 28 },
      { team: "city", p: 13, w: 8, d: 2, l: 3, gd: 15, pts: 26 },
      { team: "chelsea", p: 13, w: 7, d: 3, l: 3, gd: 9, pts: 24 },
      { team: "villa", p: 13, w: 6, d: 4, l: 3, gd: 4, pts: 22 },
      { team: "spurs", p: 13, w: 6, d: 2, l: 5, gd: 3, pts: 20 }
    ]}
  ],

  scorers: [
    { name: { ar: "لاعب الأهلي", en: "Al Ahly forward" }, team: "ahly", g: 9 },
    { name: { ar: "لاعب بيراميدز", en: "Pyramids striker" }, team: "pyramids", g: 8 },
    { name: { ar: "لاعب الزمالك", en: "Zamalek winger" }, team: "zamalek", g: 7 },
    { name: { ar: "لاعب المصري", en: "Al Masry forward" }, team: "masry", g: 6 },
    { name: { ar: "لاعب سموحة", en: "Smouha striker" }, team: "smouha", g: 5 }
  ],

  // state: done تمت | talks مفاوضات | rumor شائعة
  transfers: [
    { who: { ar: "مهاجم أفريقي", en: "African striker" }, pos: { ar: "مهاجم · 24 سنة", en: "Forward · 24" }, from: "smouha", to: "pyramids", state: "talks", fee: { ar: "حوالي 1.5 مليون دولار", en: "about $1.5m" } },
    { who: { ar: "ظهير أيسر دولي", en: "International left-back" }, pos: { ar: "مدافع · 26 سنة", en: "Defender · 26" }, from: "enppi", to: "ahly", state: "done", fee: { ar: "صفقة نهائية", en: "Permanent deal" } },
    { who: { ar: "صانع ألعاب شاب", en: "Young playmaker" }, pos: { ar: "وسط · 21 سنة", en: "Midfielder · 21" }, from: "ismaily", to: "zamalek", state: "rumor", fee: { ar: "إعارة مع خيار الشراء", en: "Loan with option" } },
    { who: { ar: "جناح سريع", en: "Pacy winger" }, pos: { ar: "جناح · 23 سنة", en: "Winger · 23" }, from: "villa", to: "chelsea", state: "talks", fee: { ar: "حوالي 40 مليون يورو", en: "about €40m" } }
  ],

  // url: ضع رابط الفيديو (يوتيوب أو فيسبوك)
  videos: [
    { title: { ar: "أهداف الجولة في دقيقتين", en: "Every goal of the round in two minutes" }, dur: "2:04", art: { k: "ball", team: "ahly" }, url: "" },
    { title: { ar: "قبل القمة: مفاتيح الفوز للفريقين", en: "Derby preview: keys to victory for both sides" }, dur: "6:18", art: { k: "jersey", team: "zamalek", n: "14" }, url: "" },
    { title: { ar: "أجمل 5 أهداف في البريميرليج هذا الأسبوع", en: "Top 5 Premier League goals this week" }, dur: "3:40", art: { k: "ball", team: "arsenal" }, url: "" },
    { title: { ar: "تحليل تكتيكي: كيف تكسر الضغط العالي", en: "Tactics: how to beat a high press" }, dur: "8:12", art: { k: "cup", team: "pyramids" }, url: "" }
  ]
};
