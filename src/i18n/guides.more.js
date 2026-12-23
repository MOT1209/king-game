/** Shorter guides, one entry per game with all three languages (same structure in each). */
export const GUIDES_MORE = {
  star: {
    ar: {
      title: 'رحلة النجوم 3D: الأسلحة والزعماء وترقية السفينة',
      description: 'دليل رحلة النجوم 3D: التحكم، والأسلحة الثلاثة، وكيف تهزم الزعيم كل خمسة مستويات، وأي ترقية تشتري أولًا. العب مجانًا في المتصفح.',
      lead: 'سفينة ملكية تطير في ممر من الحلقات المضيئة، والسفن المعادية تندفع نحوك من بعيد. تطلق، وتنحرف، وتلتقط ما يسقط، وكل خمسة مستويات ينتظرك زعيم.',
      sections: [
        { h: 'التحكم', blocks: [
          { table: [['الحركة', 'الحاسب', 'الهاتف'], ['تحرّك', 'مفاتيح الأسهم', 'عصا التحكم'], ['أطلق', 'Space أو Enter', 'زر الإطلاق'], ['إيقاف مؤقت', 'P', 'زر الإيقاف']] },
          { p: 'لا حاجة إلى الضغط المتكرر، فإبقاء زر الإطلاق مضغوطًا يطلق باستمرار. ركّز على الحركة.' },
        ] },
        { h: 'المستويات والأعداء', blocks: [
          { p: 'كل عشر سفن تسقطها ترفعك مستوى. السفينة العادية بعشر نقاط، والثقيلة بخمس وعشرين. الاصطدام بالعادية ينقص 16 من دروعك، وبالثقيلة 26، والرحلة تنتهي عندما تصل الدروع إلى الصفر.' },
          { img: '/guides/star-tunnel.webp', alt: 'السفينة الملكية في ممر من الحلقات وأمامها سفن معادية بنفسجية', cap: 'الأعداء يقتربون بسرعة، فاختر جهتك مبكرًا.' },
          { p: 'في المستوى 5 و10 و15 وما بعدها يظهر زعيم، ولا ينتهي المستوى إلا بإسقاطه. يصوّب نحوك مباشرة في البداية، ثم يطلق مروحة من الطلقات عندما يضعف، ثم حلقة حولك في النهاية. في كل نمط فراغ آمن، فابحث عنه بدل الهرب إلى الحافة.' },
        ] },
        { h: 'ما يسقط من الأعداء', blocks: [
          { ul: ['ليزر: ضرر مضاعف وطلقات أسرع. الأفضل ضد الزعيم.', 'طلقات منتشرة: أربع شحنات بدل اثنتين. مناسبة عندما يكثر الأعداء.', 'شحنات متتبّعة: تلاحق الهدف وحدها، لكنها أبطأ.', 'درع: يعيد 30 نقطة إلى دروعك.', 'عملات: للترقيات بعد الجولة.'] },
          { p: 'السلاح الملتقط يعمل 14 ثانية ثم يعود سلاحك الأصلي. والسفن الثقيلة تُسقط الأشياء ضعف العادية.' },
        ] },
        { h: 'حظيرة السفينة', blocks: [
          { p: 'ثلاث ترقيات دائمة، لكل منها ثلاث درجات بأسعار 60 ثم 150 ثم 320 عملة: هيكل أقوى يضيف 20 درعًا، ومدافع أسرع بنسبة 10٪، وشحنات أقوى بنسبة 20٪. كل زعيم تسقطه يمنحك 10 عملات، ومهام اليوم الثلاث تعطيك من 20 إلى 40 لكل مهمة.' },
          { img: '/guides/star-menu.webp', alt: 'قائمة رحلة النجوم وفيها مهام اليوم وزر الانطلاق وحظيرة السفينة', cap: 'مهام اليوم في القائمة، نفسها لكل اللاعبين.' },
        ] },
        { h: 'نصائح', blocks: [{ ul: ['اشترِ درجة من الهيكل أولًا، فهي تغفر لك خطأ كاملًا.', 'ابقَ قرب الوسط. من الحافة لا تستطيع الهرب إلا في اتجاه واحد.', 'أسقط السفن الثقيلة قبل الزعيم، فقد تعطيك ليزرًا.', 'لا تلاحق العملة إن كان خلفها عدو.'] }] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [['كيف أهزم الزعيم؟', 'تحرّك باستمرار وأطلق من الوسط. إن كان معك ليزر فاحتفظ بالضغط على الزعيم وحده.'], ['هل تبقى الترقيات؟', 'نعم، الترقيات دائمة. أما السلاح الملتقط فمؤقت.']],
    },
    de: {
      title: 'Sternenreise 3D: Waffen, Bosse und Upgrades',
      description: 'Anleitung für Sternenreise 3D: Steuerung, die drei Waffen, der Boss alle fünf Level und welches Upgrade du zuerst kaufst. Kostenlos im Browser spielen.',
      lead: 'Ein königliches Raumschiff fliegt durch leuchtende Ringe, und Gegner kommen dir schnell entgegen. Du schießt, weichst aus und sammelst ein, was herunterfällt. Alle fünf Level wartet ein Boss.',
      sections: [
        { h: 'Steuerung', blocks: [
          { table: [['Aktion', 'PC', 'Handy'], ['Bewegen', 'Pfeiltasten', 'Stick'], ['Schießen', 'Leertaste oder Enter', 'Feuer-Taste'], ['Pause', 'P', 'Pause-Taste']] },
          { p: 'Du musst nicht ständig drücken. Halte die Feuer-Taste, dann schießt das Schiff weiter, und du kannst dich auf das Fliegen konzentrieren.' },
        ] },
        { h: 'Level und Gegner', blocks: [
          { p: 'Nach je zehn Gegnern kommst du ins nächste Level. Ein normales Schiff bringt 10 Punkte, ein schweres 25. Stößt du mit einem normalen Schiff zusammen, verlierst du 16 Schild, bei einem schweren 26. Bei null ist die Reise zu Ende.' },
          { img: '/guides/star-tunnel.webp', alt: 'Das königliche Schiff in einem Tunnel aus Ringen, davor violette Gegner', cap: 'Die Gegner sind schnell. Entscheide dich früh für eine Seite.' },
          { p: 'In Level 5, 10, 15 und so weiter kommt ein Boss. Das Level endet erst, wenn du ihn besiegst. Zuerst zielt er direkt auf dich, dann schießt er einen Fächer und zum Schluss einen Ring. Es gibt immer eine sichere Lücke. Suche sie, statt an den Rand zu fliehen.' },
        ] },
        { h: 'Was Gegner fallen lassen', blocks: [
          { ul: ['Laser: doppelter Schaden und schnellere Schüsse. Am besten gegen Bosse.', 'Streuschuss: vier Schüsse statt zwei. Gut bei vielen Gegnern.', 'Zielsuchend: findet das Ziel allein, ist aber langsamer.', 'Schild: gibt dir 30 Schild zurück.', 'Münzen: für Upgrades nach der Runde.'] },
          { p: 'Eine gefundene Waffe hält 14 Sekunden. Schwere Schiffe lassen doppelt so oft etwas fallen.' },
        ] },
        { h: 'Der Hangar', blocks: [
          { p: 'Es gibt drei dauerhafte Upgrades mit je drei Stufen für 60, 150 und 320 Münzen: 20 mehr Schild, 10 % schnelleres Feuer oder 20 % mehr Schaden pro Stufe. Jeder Boss bringt 10 Münzen, und die drei Tagesmissionen bringen je 20 bis 40.' },
          { img: '/guides/star-menu.webp', alt: 'Menü von Sternenreise 3D mit Tagesmissionen, Start und Hangar', cap: 'Die Tagesmissionen sind für alle Spieler gleich.' },
        ] },
        { h: 'Tipps', blocks: [{ ul: ['Kaufe zuerst eine Stufe Schild. Das verzeiht dir einen ganzen Fehler.', 'Bleib in der Mitte. Am Rand kannst du nur in eine Richtung ausweichen.', 'Besiege schwere Schiffe kurz vor dem Boss, vielleicht bekommst du einen Laser.', 'Lass eine Münze liegen, wenn ein Gegner dahinter kommt.'] }] },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [['Wie besiege ich den Boss?', 'Bleib in Bewegung und schieße aus der Mitte. Hast du einen Laser, ziele nur auf den Boss.'], ['Bleiben die Upgrades?', 'Ja, Upgrades aus dem Hangar bleiben. Gefundene Waffen halten nur kurz.']],
    },
    en: {
      title: 'Star Voyage 3D: weapons, bosses and ship upgrades',
      description: 'A guide to Star Voyage 3D: controls, the three weapons, beating the boss every five levels, and which upgrade to buy first. Free in your browser.',
      lead: 'A royal ship flies down a tunnel of glowing rings while enemies race towards you. You shoot, swerve and collect what they drop, and every five levels a boss is waiting.',
      sections: [
        { h: 'Controls', blocks: [
          { table: [['Action', 'Computer', 'Phone'], ['Move', 'Arrow keys', 'Stick'], ['Fire', 'Space or Enter', 'Fire button'], ['Pause', 'P', 'Pause button']] },
          { p: 'There is no need to hammer the button. Hold fire and the ship keeps shooting while you concentrate on moving.' },
        ] },
        { h: 'Levels and enemies', blocks: [
          { p: 'Every ten ships you shoot down move you up a level. A standard ship is worth 10 points and a heavy one 25. Crashing into a standard ship costs 16 shield, a heavy one 26, and the voyage ends when your shield hits zero.' },
          { img: '/guides/star-tunnel.webp', alt: 'The royal ship in a tunnel of rings with purple enemies ahead', cap: 'Enemies close in quickly, so pick your side early.' },
          { p: 'A boss appears at level 5, 10, 15 and so on, and the level only ends when it falls. It aims straight at you at first, fires a fan of shots once weakened, and finishes with a ring around you. Every pattern has a safe gap: look for it instead of running to the edge.' },
        ] },
        { h: 'What enemies drop', blocks: [
          { ul: ['Laser: double damage and faster shots. Best against bosses.', 'Spread: four shots instead of two. Good when the screen is busy.', 'Homing: finds its own target, but flies more slowly.', 'Shield: gives back 30 shield.', 'Coins: for upgrades after the run.'] },
          { p: 'A weapon you pick up lasts 14 seconds. Heavy ships drop things twice as often.' },
        ] },
        { h: 'The hangar', blocks: [
          { p: 'There are three permanent upgrades with three levels each, costing 60, 150 and 320 coins: 20 more shield, 10% faster fire, or 20% more damage per level. Each boss pays 10 coins, and the three daily missions pay 20 to 40 each.' },
          { img: '/guides/star-menu.webp', alt: 'Star Voyage 3D menu with daily missions, start button and hangar', cap: 'The daily missions are the same for every player.' },
        ] },
        { h: 'Tips', blocks: [{ ul: ['Buy one level of shield first. It forgives one whole mistake.', 'Stay near the middle. At the edge you can only dodge one way.', 'Shoot heavy ships just before a boss, since one may drop a laser.', 'Leave the coin if there is an enemy right behind it.'] }] },
      ],
      faqTitle: 'Questions and answers',
      faq: [['How do I beat the boss?', 'Keep moving and fire from the middle. If you have a laser, aim at nothing but the boss.'], ['Do upgrades stay?', 'Yes, hangar upgrades are permanent. Weapons you pick up are temporary.']],
    },
  },
  restaurant: {
    ar: {
      title: 'مطعم الشيف الملكي 3D: كيف تكسب بقشيشًا أكبر',
      description: 'دليل مطعم الشيف الملكي 3D: الأطباق السبعة وأسعارها ومدة طبخها، وصبر الزبائن، والبقشيش، وأفضل ترتيب للترقيات. العب مجانًا في المتصفح.',
      lead: 'المطبخ صغير، والطابور لا ينتظر. أمامك وردية من ثلاث دقائق، وزبائن يعرف كل منهم ما يريد، وموقد واحد في البداية. السرعة تجلب البقشيش، والترتيب يجلب السرعة.',
      sections: [
        { h: 'كيف تلعب', blocks: [
          { p: 'يظهر طلب كل زبون في بطاقة أعلى الشاشة ومعها شريط صبره. اضغط الطبق المطلوب ليبدأ الطبخ، ثم اضغط بطاقة الزبون عندما يجهز. اللعبة كلها باللمس أو النقر، على الهاتف والحاسب.' },
          { img: '/guides/restaurant-shift.webp', alt: 'المطعم وفيه ثلاثة زبائن وطلباتهم في الأعلى والأطباق في الأسفل', cap: 'الطلبات في الأعلى، والأطباق أسفل الشاشة. المقفل منها يُفتح بالمستوى.' },
          { p: 'الطبق الجاهز ينتظرك، فلا ضرر من طبخ سلطة قبل أن يطلبها أحد. وهذه أول حيلة للسرعة.' },
        ] },
        { h: 'الأطباق', blocks: [
          { table: [['الطبق', 'الطبخ', 'السعر', 'يُفتح عند'], ['عصير برتقال', 'ثانية', '14', 'المستوى 1'], ['سلطة المزرعة', 'ثانيتان', '24', 'المستوى 1'], ['خبز القمح', 'ثانيتان', '30', 'المستوى 2'], ['شوربة اليقطين', '3 ثوانٍ', '36', 'المستوى 2'], ['بيض مقلي', 'ثانيتان', '32', 'المستوى 3'], ['ذرة مشوية', '4 ثوانٍ', '48', 'المستوى 3'], ['فطيرة اليقطين', '5 ثوانٍ', '64', 'المستوى 5']] },
        ] },
        { h: 'البقشيش والكومبو', blocks: [
          { p: 'إذا قدّمت الطبق والزبون ما زال في أول ربع من صبره، يترك نصف السعر بقشيشًا. وبعد ذلك ينخفض إلى الربع ثم إلى العُشر، ثم لا شيء. ومن ثالث زبون متتالٍ تكسب ذهبًا إضافيًا يزيد حتى 20 عن كل طبق. زبون واحد يغادر غاضبًا يكسر السلسلة، وكذلك الضغط على بطاقة زبون قبل أن يجهز طبقه.' },
        ] },
        { h: 'ترتيب الترقيات', blocks: [
          { ul: ['طاولة إضافية (150 للأولى): زبائن أكثر في الوقت نفسه. تبدأ بثلاث طاولات والحد ست.', 'موقد إضافي (250): طبقان معًا. أهم ترقية في اللعبة.', 'سكاكين حادة (300): كل الأطباق أسرع بنسبة 20٪.', 'قائمة أنيقة (350): صبر الزبائن أطول بنسبة 25٪.', 'فرن الطوب (400): الفطيرة في نصف الوقت. انتظر حتى المستوى 5.', 'صينية ذهبية (500): البقشيش يتضاعف.'] },
          { img: '/guides/restaurant-menu.webp', alt: 'قائمة مطعم الشيف الملكي وفيها ابدأ الوردية والترقيات', cap: 'زر الترقيات متاح قبل الوردية وأثناءها.' },
        ] },
        { h: 'نصائح', blocks: [{ ul: ['خدم صاحب الشريط الأقصر أولًا، لا من وصل أولًا.', 'ابدأ الطبق الطويل فورًا، واملأ وقت انتظاره بالعصير والسلطة.', 'لا تشترِ طاولة رابعة قبل الموقد الثاني، وإلا زاد الزحام ولم تلحق.'] }] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [['هل تبقى ترقياتي بعد الوردية؟', 'نعم، الذهب والمستوى والترقيات تبقى معك في كل وردية.'], ['ما الذي يحدد نتيجتي؟', 'مجموع ما كسبته من الأطباق والبقشيش والسلسلة.']],
    },
    de: {
      title: 'Königsküche 3D: So bekommst du mehr Trinkgeld',
      description: 'Anleitung für Königsküche 3D: alle sieben Gerichte mit Preis und Kochzeit, Geduld der Gäste, Trinkgeld und die beste Reihenfolge der Upgrades. Kostenlos im Browser.',
      lead: 'Die Küche ist klein, und die Gäste warten nicht gern. Eine Schicht dauert drei Minuten, und am Anfang hast du nur einen Herd. Wer schnell ist, bekommt Trinkgeld. Wer gut plant, ist schnell.',
      sections: [
        { h: 'So wird gespielt', blocks: [
          { p: 'Oben siehst du für jeden Gast eine Karte mit seiner Bestellung und seiner Geduld. Tippe auf das Gericht, dann wird es gekocht. Ist es fertig, tippe auf die Karte des Gastes. Das ganze Spiel funktioniert mit Tippen oder Klicken.' },
          { img: '/guides/restaurant-shift.webp', alt: 'Restaurant mit drei Gästen, Bestellungen oben und Gerichten unten', cap: 'Bestellungen oben, Gerichte unten. Gesperrte Gerichte öffnen sich mit dem Level.' },
          { p: 'Fertige Gerichte bleiben liegen. Du kannst also einen Salat kochen, bevor ihn jemand bestellt. Das spart viel Zeit.' },
        ] },
        { h: 'Die Gerichte', blocks: [
          { table: [['Gericht', 'Kochzeit', 'Preis', 'Ab'], ['Orangensaft', '1 s', '14', 'Level 1'], ['Salat', '2 s', '24', 'Level 1'], ['Weizenbrot', '2 s', '30', 'Level 2'], ['Kürbissuppe', '3 s', '36', 'Level 2'], ['Spiegelei', '2 s', '32', 'Level 3'], ['Gegrillter Mais', '4 s', '48', 'Level 3'], ['Kürbiskuchen', '5 s', '64', 'Level 5']] },
        ] },
        { h: 'Trinkgeld und Combo', blocks: [
          { p: 'Servierst du sehr schnell, gibt der Gast die Hälfte des Preises als Trinkgeld. Später ist es ein Viertel, dann ein Zehntel und am Ende nichts mehr. Ab dem dritten Gast hintereinander bekommst du extra Gold, bis zu 20 pro Gericht. Geht ein Gast wütend, ist die Serie vorbei. Das passiert auch, wenn du auf eine Karte tippst, bevor das Gericht fertig ist.' },
        ] },
        { h: 'Welches Upgrade zuerst?', blocks: [
          { ul: ['Tisch (der erste kostet 150): mehr Gäste zur gleichen Zeit. Du hast drei, höchstens sechs sind möglich.', 'Zweiter Herd (250): zwei Gerichte zur gleichen Zeit. Das wichtigste Upgrade.', 'Scharfe Messer (300): alles kocht 20 % schneller.', 'Schöne Karte (350): Gäste warten 25 % länger.', 'Steinofen (400): Kuchen in der halben Zeit. Warte damit bis Level 5.', 'Goldenes Tablett (500): doppeltes Trinkgeld.'] },
          { img: '/guides/restaurant-menu.webp', alt: 'Menü der Königsküche mit Schicht starten und Upgrades', cap: 'Upgrades kannst du vor und während der Schicht kaufen.' },
        ] },
        { h: 'Tipps', blocks: [{ ul: ['Bediene zuerst den Gast mit der kürzesten Geduld, nicht den ersten.', 'Starte lange Gerichte sofort und mach in der Zwischenzeit Saft und Salat.', 'Kaufe den zweiten Herd vor dem vierten Tisch. Sonst wird es zu voll.'] }] },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [['Bleiben meine Upgrades nach der Schicht?', 'Ja, Gold, Level und Upgrades bleiben für die nächste Schicht.'], ['Woraus besteht mein Ergebnis?', 'Aus allem, was du mit Gerichten, Trinkgeld und Serien verdient hast.']],
    },
    en: {
      title: 'Royal Chef Restaurant 3D: how to earn bigger tips',
      description: 'A guide to Royal Chef Restaurant 3D: all seven dishes with prices and cooking times, customer patience, tips, and the best upgrade order. Free in your browser.',
      lead: 'The kitchen is small and the queue will not wait. You have a three-minute shift, customers who know exactly what they want, and a single stove to begin with. Speed brings tips, and good planning brings speed.',
      sections: [
        { h: 'How to play', blocks: [
          { p: 'Each customer’s order appears on a card at the top with a patience bar. Tap the dish to start cooking, then tap the customer’s card once it is ready. The whole game works by tapping or clicking, on phone and computer alike.' },
          { img: '/guides/restaurant-shift.webp', alt: 'The restaurant with three customers, orders on top and dishes below', cap: 'Orders at the top, dishes at the bottom. Locked dishes open as you level up.' },
          { p: 'A finished dish waits for you, so it is fine to cook a salad before anyone asks for one. That is your first speed trick.' },
        ] },
        { h: 'The dishes', blocks: [
          { table: [['Dish', 'Cooking', 'Price', 'Unlocks at'], ['Orange juice', '1 s', '14', 'Level 1'], ['Farm salad', '2 s', '24', 'Level 1'], ['Wheat bread', '2 s', '30', 'Level 2'], ['Pumpkin soup', '3 s', '36', 'Level 2'], ['Fried egg', '2 s', '32', 'Level 3'], ['Grilled corn', '4 s', '48', 'Level 3'], ['Pumpkin pie', '5 s', '64', 'Level 5']] },
        ] },
        { h: 'Tips and combos', blocks: [
          { p: 'Serve while the customer is still in the first quarter of their patience and they tip half the price. After that it drops to a quarter, then a tenth, then nothing. From the third customer in a row you also earn bonus gold, up to 20 per dish. One customer leaving angry breaks the streak, and so does tapping a card before the dish is ready.' },
        ] },
        { h: 'Upgrade order', blocks: [
          { ul: ['Extra table (150 for the first): more customers at once. You start with three and can have six.', 'Second stove (250): two dishes at the same time. The most important upgrade.', 'Sharp knives (300): everything cooks 20% faster.', 'Elegant menu (350): customers wait 25% longer.', 'Brick oven (400): pie in half the time. Save it for level 5.', 'Golden tray (500): doubles your tips.'] },
          { img: '/guides/restaurant-menu.webp', alt: 'Royal Chef Restaurant menu with start shift and upgrades', cap: 'You can buy upgrades before a shift or during it.' },
        ] },
        { h: 'Tips', blocks: [{ ul: ['Serve the customer with the shortest bar first, not the one who arrived first.', 'Start slow dishes right away and fill the wait with juice and salad.', 'Buy the second stove before a fourth table, or the crowd will outrun you.'] }] },
      ],
      faqTitle: 'Questions and answers',
      faq: [['Do my upgrades stay after a shift?', 'Yes, gold, level and upgrades carry over to every shift.'], ['What decides my score?', 'Everything you earned from dishes, tips and streaks.']],
    },
  },
  penalty: {
    ar: {
      title: 'ركلات الجزاء الملكية 3D: كيف تخدع الحارس',
      description: 'دليل ركلات الجزاء الملكية 3D: القوة والانحناء والرياح، ونقاط الزاوية والحلقة، ولماذا يتعلّم الحارس جهتك المفضلة. العب مجانًا في المتصفح.',
      lead: 'أنت والحارس وأحد عشر مترًا. تسحب الكرة نحو المرمى فتنطلق كما رسمتها تمامًا. الأولى سهلة، لكن هذا الحارس يتذكّر أين سددت.',
      sections: [
        { h: 'التسديد', blocks: [
          { p: 'اسحب من الكرة إلى المكان الذي تريده في المرمى، بالإصبع أو بالفأرة. لا توجد أزرار أخرى، وشكل السحبة يحدد كل شيء:' },
          { ul: ['نهاية السحبة: المكان الذي تتجه إليه الكرة.', 'السرعة: السحب الأسرع تسديدة أقوى، ووقت أقل للحارس.', 'الانحناء: السحب المقوّس يلفّ الكرة في الهواء.'] },
          { img: '/guides/penalty-dive.webp', alt: 'الحارس يرتمي نحو الزاوية والكرة في طريقها إلى المرمى', cap: 'الحارس يقرأ أول اتجاه للكرة، والانحناء يخدعه.' },
          { p: 'انتبه: القوة الزائدة جدًا ترفع الكرة، فقد تطير فوق العارضة إن صوّبت عاليًا.' },
        ] },
        { h: 'النقاط', blocks: [
          { table: [['التسديدة', 'النقاط'], ['هدف', '10'], ['في الزاوية العليا', '10 إضافية'], ['داخل الحلقة المتحركة', '15 إضافية']] },
          { p: 'كل ثلاثة أهداف متتالية ترفع المضاعف درجة، حتى ×5. فهدف في الزاوية العليا وداخل الحلقة معًا يساوي 35، ويصبح 175 مع أعلى مضاعف. تنتهي الجولة بعد ثلاث ركلات ضائعة.' },
          { img: '/guides/penalty-goal.webp', alt: 'هدف وزيادة عشر نقاط والحارس على الأرض', cap: 'كل هدف يقرّبك من المضاعف التالي.' },
        ] },
        { h: 'كيف تصعب اللعبة', blocks: [
          { p: 'كل أربعة أهداف ترفع المستوى. من المستوى الثاني تظهر حلقة تتحرك داخل المرمى، ومن الرابع تهبّ رياح تحرف الكرة، فصوّب قليلًا عكس اتجاهها. والحارس يصبح أسرع ويخطئ أقل.' },
          { p: 'الأهم أنه ينظر إلى آخر أربع تسديدات لك، ويقف أقرب إلى الجهة التي تكررها. إن سددت يمينًا ثلاث مرات فسيكون ينتظرك هناك.' },
        ] },
        { h: 'نصائح', blocks: [{ ul: ['بدّل الجهة كل ركلة أو ركلتين.', 'سدّد مبتعدًا عن الحارس، فالكرات القريبة منه أسهل عليه.', 'اترك الحلقة إن كانت خلف الحارس. السلسلة أهم من 15 نقطة.', 'في الرياح القوية سدّد أقوى وفي منتصف الارتفاع.'] }] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [['لماذا تطير الكرة فوق المرمى؟', 'السحبة كانت سريعة جدًا أو عالية جدًا. خفّف السرعة قليلًا أو أنزل نهاية السحبة.'], ['هل يعود المضاعف إذا أضعت ركلة؟', 'يعود إلى ×1، ثم ترفعه من جديد بثلاثة أهداف متتالية.']],
    },
    de: {
      title: 'Königliches Elfmeterschießen 3D: So täuschst du den Torwart',
      description: 'Anleitung für das Königliche Elfmeterschießen 3D: Kraft, Effet und Wind, Punkte für Winkel und Ring und warum der Torwart sich deine Lieblingsecke merkt.',
      lead: 'Du, der Torwart und elf Meter. Du ziehst den Ball Richtung Tor, und er fliegt genau so, wie du gezogen hast. Der erste Schuss ist leicht. Aber dieser Torwart merkt sich, wohin du schießt.',
      sections: [
        { h: 'Der Schuss', blocks: [
          { p: 'Ziehe mit dem Finger oder der Maus vom Ball zu der Stelle im Tor, die du treffen willst. Andere Tasten gibt es nicht, deine Bewegung entscheidet alles:' },
          { ul: ['Das Ende der Bewegung: Dorthin fliegt der Ball.', 'Das Tempo: Schnelles Ziehen macht den Schuss hart, der Torwart hat weniger Zeit.', 'Die Kurve: Ziehst du einen Bogen, dreht sich der Ball in der Luft.'] },
          { img: '/guides/penalty-dive.webp', alt: 'Der Torwart springt in die Ecke, der Ball fliegt zum Tor', cap: 'Der Torwart liest die erste Richtung. Ein Bogen täuscht ihn.' },
          { p: 'Vorsicht: Mit zu viel Kraft steigt der Ball und fliegt leicht über die Latte.' },
        ] },
        { h: 'Punkte', blocks: [
          { table: [['Schuss', 'Punkte'], ['Tor', '10'], ['Oben im Winkel', '10 extra'], ['Durch den beweglichen Ring', '15 extra']] },
          { p: 'Nach je drei Toren hintereinander steigt der Faktor, bis ×5. Ein Tor im Winkel und im Ring bringt 35 Punkte, mit dem höchsten Faktor 175. Nach drei verschossenen Elfmetern ist Schluss.' },
          { img: '/guides/penalty-goal.webp', alt: 'Tor mit zehn Punkten, der Torwart liegt am Boden', cap: 'Jedes Tor bringt dich näher an den nächsten Faktor.' },
        ] },
        { h: 'So wird es schwerer', blocks: [
          { p: 'Alle vier Tore steigt das Level. Ab Level 2 bewegt sich ein Ring im Tor, ab Level 4 kommt Wind dazu. Ziele dann etwas gegen den Wind. Der Torwart wird schneller und macht weniger Fehler.' },
          { p: 'Am wichtigsten: Er schaut auf deine letzten vier Schüsse und stellt sich näher an die Seite, die du oft wählst. Schießt du dreimal nach rechts, wartet er dort.' },
        ] },
        { h: 'Tipps', blocks: [{ ul: ['Wechsle nach ein oder zwei Schüssen die Seite.', 'Schieße weit weg vom Torwart. Nahe Bälle hält er leichter.', 'Ist der Ring hinter dem Torwart, lass ihn aus. Die Serie ist wichtiger als 15 Punkte.', 'Bei starkem Wind: fester schießen, auf halber Höhe.'] }] },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [['Warum fliegt der Ball über das Tor?', 'Du hast zu schnell oder zu hoch gezogen. Zieh etwas langsamer oder ende weiter unten.'], ['Verliere ich den Faktor, wenn ich verschieße?', 'Ja, er fällt auf ×1. Mit drei Toren hintereinander steigt er wieder.']],
    },
    en: {
      title: 'Royal Penalty 3D: how to fool the goalkeeper',
      description: 'A guide to Royal Penalty 3D: power, curve and wind, points for the top corner and the ring, and why the keeper learns your favourite side. Free in your browser.',
      lead: 'You, the keeper and eleven metres. You drag the ball towards the goal and it flies exactly as you drew it. The first one is easy, but this keeper remembers where you shoot.',
      sections: [
        { h: 'Taking the shot', blocks: [
          { p: 'Drag from the ball to the spot you want in the goal, with your finger or the mouse. There are no other buttons; the shape of the drag decides everything:' },
          { ul: ['Where it ends: that is where the ball is heading.', 'Speed: a faster drag is a harder shot and gives the keeper less time.', 'Curve: a bent drag makes the ball swerve in the air.'] },
          { img: '/guides/penalty-dive.webp', alt: 'The keeper diving to the corner as the ball flies towards goal', cap: 'The keeper reads the first direction of the ball, so a curve fools him.' },
          { p: 'Be careful: too much power lifts the ball, and a high shot may sail over the bar.' },
        ] },
        { h: 'Points', blocks: [
          { table: [['Shot', 'Points'], ['Goal', '10'], ['Top corner', '10 extra'], ['Through the moving ring', '15 extra']] },
          { p: 'Every three goals in a row raise the multiplier, up to ×5. A goal in the top corner and through the ring is worth 35, or 175 at the highest multiplier. The round ends after three misses.' },
          { img: '/guides/penalty-goal.webp', alt: 'A goal worth ten points with the keeper on the ground', cap: 'Each goal takes you closer to the next multiplier.' },
        ] },
        { h: 'How it gets harder', blocks: [
          { p: 'The level goes up every four goals. From level two a ring moves around inside the goal, and from level four wind bends the ball, so aim slightly against it. The keeper also gets quicker and makes fewer mistakes.' },
          { p: 'Most important of all, he looks at your last four shots and stands closer to the side you keep choosing. Shoot right three times and he will be waiting there.' },
        ] },
        { h: 'Tips', blocks: [{ ul: ['Switch sides every shot or two.', 'Shoot well away from the keeper. Balls close to him are easier to save.', 'Skip the ring if it is behind the keeper. The streak matters more than 15 points.', 'In strong wind, shoot harder and at mid-height.'] }] },
      ],
      faqTitle: 'Questions and answers',
      faq: [['Why does the ball fly over the goal?', 'The drag was too fast or too high. Slow down a little or end it lower.'], ['Do I lose the multiplier when I miss?', 'Yes, it drops to ×1, and three goals in a row start raising it again.']],
    },
  },
  snake: {
    ar: {
      title: 'ثعبان الملك: كيف تكبر وتبقى حيًّا',
      description: 'دليل ثعبان الملك: التحكم بالحاسب والهاتف، ومتى تستخدم الاندفاع، وكيف توقع الثعابين الأخرى في الفخ. العب مجانًا في المتصفح.',
      lead: 'ساحة دائرية مظلمة، ونقاط ملوّنة، وعشرة ثعابين تريد ما تريده أنت. تبدأ صغيرًا بكتلة 10، وكل قضمة تجعلك أطول وأخطر، وأصعب في الالتفاف أيضًا.',
      sections: [
        { h: 'القواعد', blocks: [
          { p: 'كل الطعام لتكبر. إذا لمس رأسك جسم ثعبان آخر أو حدّ الساحة انتهت الجولة، وإذا لمس رأس غيرك جسمك خسر هو. لذلك لا يهمّ من الأكبر، بل من يقطع الطريق على الآخر. ونتيجتك هي كتلتك عند النهاية.' },
          { img: '/guides/snake-arena.webp', alt: 'ثعبان أخضر في ساحة مظلمة بين نقاط الطعام وقائمة المتصدرين', cap: 'قائمة المتصدرين تعرض كتلة كل ثعبان.' },
        ] },
        { h: 'التحكم', blocks: [
          { table: [['الحركة', 'الحاسب', 'الهاتف'], ['الاتجاه', 'الفأرة، أو الأسهم وWASD', 'عصا التحكم'], ['اندفاع', 'Space أو زر الفأرة', 'زر Boost'], ['إيقاف مؤقت', 'Esc أو P', '—']] },
        ] },
        { h: 'الاندفاع', blocks: [
          { p: 'الاندفاع يزيد سرعتك بنسبة 70٪، لكنه يأكل من كتلتك 12 نقطة في الثانية، ويترك خلفك طعامًا لغيرك. لا يعمل إلا إذا كانت كتلتك 15 أو أكثر. استعمله لثانية واحدة تقطع بها الطريق أو تنجو، لا للتنقل.' },
        ] },
        { h: 'خطة للفوز', blocks: [{ ul: ['في البداية ابتعد عن الوسط واجمع الطعام المتفرق بهدوء.', 'ابحث عن القطع النادرة، فكل واحدة منها تساوي 5.', 'لتوقع ثعبانًا، سر بجانبه ثم اندفع وانعطف أمام رأسه.', 'عندما يموت ثعبان كبير يترك طعامًا كثيرًا. اقترب بحذر، فالجميع قادم.', 'كلما كبرت اترك مسافة أوسع، فجسمك الطويل قد يحاصرك.'] }] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [['هل ألعب ضد لاعبين حقيقيين؟', 'لا، المنافسون آليون. ويمكنك إيقافهم من شاشة البداية لتتدرب وحدك.'], ['لماذا لا يعمل الاندفاع؟', 'كتلتك أقل من 15. كل قليلًا أولًا.']],
    },
    de: {
      title: 'King Snake: wachsen und am Leben bleiben',
      description: 'Anleitung für King Snake: Steuerung am PC und Handy, wann sich der Boost lohnt und wie du andere Schlangen in die Falle lockst. Kostenlos im Browser spielen.',
      lead: 'Eine dunkle runde Arena, bunte Punkte und zehn Schlangen, die dasselbe wollen wie du. Du startest klein mit Masse 10. Mit jedem Bissen wirst du länger und gefährlicher, aber auch schwerer zu lenken.',
      sections: [
        { h: 'Die Regeln', blocks: [
          { p: 'Friss, um zu wachsen. Berührt dein Kopf den Körper einer anderen Schlange oder den Rand, ist die Runde vorbei. Berührt ein anderer Kopf deinen Körper, verliert der andere. Es zählt also nicht, wer größer ist, sondern wer den Weg abschneidet. Dein Ergebnis ist deine Masse am Ende.' },
          { img: '/guides/snake-arena.webp', alt: 'Grüne Schlange in dunkler Arena zwischen Futterpunkten und Rangliste', cap: 'Die Liste zeigt die Masse jeder Schlange.' },
        ] },
        { h: 'Steuerung', blocks: [
          { table: [['Aktion', 'PC', 'Handy'], ['Richtung', 'Maus, Pfeiltasten oder WASD', 'Stick'], ['Boost', 'Leertaste oder Maustaste', 'Boost-Taste'], ['Pause', 'Esc oder P', '—']] },
        ] },
        { h: 'Der Boost', blocks: [
          { p: 'Mit Boost bist du 70 % schneller. Er kostet aber 12 Masse pro Sekunde, und du lässt Futter für andere liegen. Du brauchst mindestens Masse 15. Nutze ihn für eine Sekunde, um jemandem den Weg abzuschneiden oder zu fliehen, nicht für lange Strecken.' },
        ] },
        { h: 'So gewinnst du', blocks: [{ ul: ['Bleib am Anfang weg von der Mitte und sammle in Ruhe Futter.', 'Suche die seltenen Stücke, jedes zählt 5.', 'Für eine Falle: Schwimm neben einer Schlange, gib Boost und biege vor ihrem Kopf ab.', 'Stirbt eine große Schlange, bleibt viel Futter liegen. Sei vorsichtig, alle kommen dorthin.', 'Je größer du bist, desto mehr Platz brauchst du. Dein eigener Körper kann dir den Weg versperren.'] }] },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [['Spiele ich gegen echte Menschen?', 'Nein, die Gegner steuert der Computer. Auf dem Startbildschirm kannst du sie ausschalten und allein üben.'], ['Warum geht der Boost nicht?', 'Deine Masse ist kleiner als 15. Friss zuerst noch etwas.']],
    },
    en: {
      title: 'King Snake: how to grow and stay alive',
      description: 'A guide to King Snake: controls on computer and phone, when a boost is worth it, and how to trap the other snakes. Play free in your browser.',
      lead: 'A dark round arena, bright dots, and ten snakes that want the same things you do. You start small with a mass of 10. Every bite makes you longer and more dangerous, and harder to turn around.',
      sections: [
        { h: 'The rules', blocks: [
          { p: 'Eat to grow. If your head touches another snake’s body or the edge of the arena, the round is over. If another head touches your body, they lose. So it does not matter who is bigger, only who cuts off whom. Your score is your mass at the end.' },
          { img: '/guides/snake-arena.webp', alt: 'A green snake in a dark arena among food dots and the leader list', cap: 'The leader list shows the mass of every snake.' },
        ] },
        { h: 'Controls', blocks: [
          { table: [['Action', 'Computer', 'Phone'], ['Direction', 'Mouse, arrow keys or WASD', 'Stick'], ['Boost', 'Space or mouse button', 'Boost button'], ['Pause', 'Esc or P', '—']] },
        ] },
        { h: 'The boost', blocks: [
          { p: 'A boost makes you 70% faster, but it burns 12 mass a second and leaves food behind for others. It only works with a mass of 15 or more. Use it for one second to cut someone off or escape, not for getting around.' },
        ] },
        { h: 'A plan for winning', blocks: [{ ul: ['Stay away from the middle at first and collect scattered food in peace.', 'Look for the rare pieces; each is worth 5.', 'To set a trap, swim alongside a snake, boost, then turn across its head.', 'A big snake leaves a lot of food when it dies. Approach with care, because everyone is coming.', 'Leave more room as you grow. Your own long body can box you in.'] }] },
      ],
      faqTitle: 'Questions and answers',
      faq: [['Am I playing against real people?', 'No, the rivals are bots. You can switch them off on the start screen to practise alone.'], ['Why doesn’t the boost work?', 'Your mass is below 15. Eat a little more first.']],
    },
  },
  flag: {
    ar: {
      title: 'تخمين الأعلام: تعلّم أعلام الدول وأنت تلعب',
      description: 'دليل تخمين الأعلام: مستويات الصعوبة الثلاثة، والتلميحات، وتحدي اليوم، وطرق سهلة لحفظ الأعلام المتشابهة. العب مجانًا في المتصفح.',
      lead: 'يظهر اسم دولة وأمامك أربعة أعلام، وواحد منها فقط صحيح. تبدو سهلة حتى تلتقي بأعلام متشابهة، أو يبدأ المؤقت بالعد.',
      sections: [
        { h: 'كيف تلعب', blocks: [
          { p: 'اضغط العلم الذي تظنه صحيحًا. إن أخطأت تعرض لك اللعبة الإجابة الصحيحة، فتتعلم من كل سؤال. تستطيع اللعب بأعلام العالم كله، أو اختيار قارة واحدة، أو الدول العربية فقط، من بين أكثر من خمسين دولة.' },
          { img: '/guides/flag-menu.webp', alt: 'شاشة بداية تخمين الأعلام وفيها اختيار الصعوبة والفئة', cap: 'اختر الصعوبة والفئة ثم ابدأ.' },
        ] },
        { h: 'مستويات الصعوبة', blocks: [
          { table: [['المستوى', 'الأسئلة', 'الوقت لكل سؤال'], ['سهل', '10', 'بلا مؤقت'], ['متوسط', '10', '15 ثانية'], ['صعب', '12', '10 ثوانٍ']] },
          { p: 'في كل سؤال تلميح واحد يخبرك بعاصمة الدولة وقارتها.' },
        ] },
        { h: 'تحدي اليوم', blocks: [{ p: 'الأسئلة نفسها لكل اللاعبين في اليوم الواحد، وتُحفظ أفضل نتيجة لك. تحدَّ صديقًا أو أحد أفراد العائلة وقارنا النتيجتين.' }] },
        { h: 'كيف تحفظ الأعلام', blocks: [{ ul: ['ابدأ بفئة صغيرة، مثل الدول العربية، ثم انتقل إلى قارة أخرى.', 'اربط العلم بشكل: الأرزة في علم لبنان، والقرص الأحمر في علم اليابان.', 'في الأعلام المتشابهة احفظ الفرق وحده. في علم العراق كتابة خضراء، وفي علم اليمن خطوط فقط.', 'انتبه إلى ترتيب الألوان واتجاه الخطوط، عمودية أم أفقية.', 'استبعد الأعلام التي تعرفها أولًا، فقد يبقى علم واحد.'] }] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [['هل تناسب اللعبة الأطفال؟', 'نعم. المستوى السهل بلا مؤقت، والإجابة الصحيحة تظهر بعد كل خطأ.'], ['هل يمكن اللعب بالإنجليزية؟', 'نعم، زر EN أعلى الشاشة يبدّل اللغة.']],
    },
    de: {
      title: 'Flaggen raten: Flaggen lernen beim Spielen',
      description: 'Anleitung für Flaggen raten: drei Schwierigkeiten, Hinweise, die Tagesherausforderung und einfache Tricks für ähnliche Flaggen. Kostenlos im Browser spielen.',
      lead: 'Du liest den Namen eines Landes und siehst vier Flaggen. Nur eine ist richtig. Das klingt leicht, bis zwei Flaggen fast gleich aussehen oder die Uhr läuft.',
      sections: [
        { h: 'So wird gespielt', blocks: [
          { p: 'Tippe auf die Flagge, die du für richtig hältst. Bei einem Fehler zeigt dir das Spiel die richtige Antwort, so lernst du bei jeder Frage. Du kannst mit der ganzen Welt spielen, mit einem Kontinent oder nur mit arabischen Ländern. Es gibt mehr als fünfzig Länder.' },
          { img: '/guides/flag-menu.webp', alt: 'Startbildschirm von Flaggen raten mit Schwierigkeit und Kategorie', cap: 'Wähle Schwierigkeit und Kategorie, dann geht es los.' },
        ] },
        { h: 'Die Schwierigkeiten', blocks: [
          { table: [['Stufe', 'Fragen', 'Zeit pro Frage'], ['Leicht', '10', 'ohne Uhr'], ['Mittel', '10', '15 Sekunden'], ['Schwer', '12', '10 Sekunden']] },
          { p: 'Bei jeder Frage hast du einen Hinweis. Er zeigt dir die Hauptstadt und den Kontinent.' },
        ] },
        { h: 'Die Tagesherausforderung', blocks: [{ p: 'An einem Tag bekommen alle Spieler dieselben Fragen, und dein bestes Ergebnis wird gespeichert. Spiele gegen Freunde oder deine Familie und vergleicht eure Punkte.' }] },
        { h: 'So merkst du dir Flaggen', blocks: [{ ul: ['Beginne mit einer kleinen Gruppe und nimm danach den nächsten Kontinent.', 'Verbinde die Flagge mit einem Bild: der Baum bei Libanon, der rote Kreis bei Japan.', 'Merke dir bei ähnlichen Flaggen nur den Unterschied. Irak hat eine grüne Schrift, Jemen nur Streifen.', 'Achte auf die Reihenfolge der Farben und darauf, ob die Streifen senkrecht oder waagerecht sind.', 'Schließe zuerst die Flaggen aus, die du kennst. Oft bleibt nur eine übrig.'] }] },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [['Ist das Spiel gut für Kinder?', 'Ja. Die leichte Stufe hat keine Uhr, und nach jedem Fehler siehst du die richtige Antwort.'], ['In welcher Sprache ist das Spiel?', 'Auf Arabisch und Englisch. Mit der Taste EN oben wechselst du die Sprache.']],
    },
    en: {
      title: 'Guess the Flag: learn world flags while you play',
      description: 'A guide to Guess the Flag: the three difficulty levels, hints, the daily challenge, and easy ways to remember flags that look alike. Free in your browser.',
      lead: 'You read the name of a country and see four flags, only one of which is right. It sounds easy until two of them look almost the same, or the clock starts running.',
      sections: [
        { h: 'How to play', blocks: [
          { p: 'Tap the flag you think is right. If you are wrong the game shows you the correct one, so you learn from every question. Play with the whole world, a single continent or just the Arab countries, from more than fifty countries in all.' },
          { img: '/guides/flag-menu.webp', alt: 'Guess the Flag start screen with difficulty and category', cap: 'Choose a difficulty and a category, then start.' },
        ] },
        { h: 'Difficulty levels', blocks: [
          { table: [['Level', 'Questions', 'Time per question'], ['Easy', '10', 'no timer'], ['Medium', '10', '15 seconds'], ['Hard', '12', '10 seconds']] },
          { p: 'You get one hint per question, which tells you the country’s capital and continent.' },
        ] },
        { h: 'The daily challenge', blocks: [{ p: 'Everyone gets the same questions on the same day, and your best result is saved. Challenge a friend or someone in the family and compare scores.' }] },
        { h: 'How to remember flags', blocks: [{ ul: ['Start with a small group, then move on to another continent.', 'Link the flag to a picture: the cedar tree for Lebanon, the red disc for Japan.', 'For similar flags, learn only the difference. Iraq has green writing; Yemen has stripes alone.', 'Notice the order of the colours, and whether the stripes run up or across.', 'Rule out the flags you know first. Often only one is left.'] }] },
      ],
      faqTitle: 'Questions and answers',
      faq: [['Is it suitable for children?', 'Yes. The easy level has no timer, and the right answer appears after every mistake.'], ['Can I play in English?', 'Yes, the EN button at the top changes the language.']],
    },
  },
  paper2: {
    ar: {
      title: 'كينغ تيريتوري: احتل الخريطة قبل أن يقطعوا خطك',
      description: 'دليل كينغ تيريتوري: الأوضاع الثلاثة، والعوالم الستة، والقوى الخاصة، واللعب مع الأصدقاء، وخطط الاستيلاء الآمن. العب مجانًا في المتصفح.',
      lead: 'لديك قطعة أرض صغيرة، وخلف حدودها خريطة كاملة. اخرج وارسم خطًا وعد إلى أرضك، فيصبح كل ما أحطت به ملكك. لكن طالما أنت في الخارج، فخطك هو نقطة ضعفك.',
      sections: [
        { h: 'الفكرة', blocks: [
          { p: 'عندما تخرج من أرضك الملوّنة ترسم خلفك خطًا. ارجع إلى أرضك لتستولي على المساحة التي أحاط بها الخط. إذا قطع أحد خطك قبل عودتك خسرت، وإذا قطعت أنت خط غيرك خرج من اللعبة وربحت 50 عملة.' },
          { img: '/guides/paper2-trail.webp', alt: 'لاعب خارج أرضه وخلفه خط أزرق ومنافس قريب', cap: 'الخط الطويل خطر: المنافس يقترب والشاشة تتوهج بالأحمر.' },
          { p: 'اللعبة تبدأ بدرس قصير من ست خطوات. أكمله في المرة الأولى، فيعطيك 100 عملة.' },
        ] },
        { h: 'التحكم', blocks: [
          { table: [['الحركة', 'الحاسب', 'الهاتف'], ['الاتجاه', 'الأسهم أو WASD', 'عصا التحكم'], ['إيقاف مؤقت', 'Esc', 'زر الإيقاف'], ['كتم الصوت', 'M', 'من الإعدادات']] },
        ] },
        { h: 'الأوضاع والعوالم', blocks: [
          { ul: ['كلاسيكي: امتلك نصف الخريطة لتفوز.', 'سباق 3 دقائق: الأكبر مساحة عند نهاية الوقت يفوز.', 'البقاء: لا عودة بعد الموت، وآخر لاعب يفوز.'] },
          { table: [['العالم', 'يُفتح عند', 'ما يميّزه'], ['المملكة', 'البداية', 'بلا مفاجآت'], ['الغابة', 'البداية', 'أشجار تسد الطريق'], ['الجليد', 'المستوى 2', 'الدوران أبطأ'], ['الصحراء', 'المستوى 3', 'عواصف تبطئ الجميع'], ['الفضاء', 'المستوى 5', 'الجميع أسرع، وقوى أكثر'], ['البركان', 'المستوى 8', 'حمم تحرق من يلمسها']] },
          { img: '/guides/paper2-menu.webp', alt: 'قائمة كينغ تيريتوري وفيها الوضع والعالم والخريطة وصعوبة البوتات', cap: 'من القائمة تختار الوضع والعالم والخريطة وصعوبة المنافسين.' },
        ] },
        { h: 'القوى الخاصة', blocks: [{ ul: ['السرعة: للعودة من رحلة طويلة.', 'الدرع: يحميك من قطع خطك مرة واحدة.', 'الشبح: تمر فوق الخطوط بأمان.', 'المغناطيس: يجذب العملات إليك.'] }] },
        { h: 'اللعب مع الأصدقاء', blocks: [{ p: 'من تبويب «أونلاين» أنشئ غرفة خاصة وأرسل كودها من خمسة أحرف، أو اختر اللعب السريع لتدخل غرفة مفتوحة. تتسع الغرفة لستة لاعبين. إذا غادر من أنشأ الغرفة تنتهي للجميع.' }] },
        { h: 'نصائح', blocks: [{ ul: ['خذ مساحات صغيرة ومتتالية. عدة استيلاءات خلال خمس ثوانٍ تعطيك كومبو وعملات مضاعفة.', 'لا تخرج بعيدًا إلا إذا كان الطريق حولك فارغًا.', 'اهجم على خط المنافس من الجانب وهو بعيد عن أرضه.', 'توسّع على طول الحافة أولًا، فلا يأتيك أحد من جهتها.'] }] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [['هل أحتاج إلى إنترنت؟', 'اللعب مع الأصدقاء يحتاج إلى اتصال. أما الأوضاع العادية فتلعبها ضد منافسين آليين.'], ['فيمَ أصرف العملات؟', 'في المتجر على ألوان ونقوش وعيون وخطوط. هي للشكل فقط ولا تعطيك قوة.']],
    },
    de: {
      title: 'King Territory: Erobere die Karte, bevor sie deine Linie kreuzen',
      description: 'Anleitung für King Territory: drei Modi, sechs Welten, Spezialkräfte, Spielen mit Freunden und sichere Pläne zum Erobern. Kostenlos im Browser spielen.',
      lead: 'Du hast ein kleines Stück Land, und dahinter liegt die ganze Karte. Geh hinaus, zieh eine Linie und komm zurück. Alles, was du umkreist hast, gehört dir. Aber solange du draußen bist, ist deine Linie deine Schwachstelle.',
      sections: [
        { h: 'Die Idee', blocks: [
          { p: 'Verlässt du dein farbiges Land, ziehst du eine Linie hinter dir her. Kommst du zurück, bekommst du die ganze Fläche innerhalb der Linie. Kreuzt vorher jemand deine Linie, verlierst du. Kreuzt du die Linie eines anderen, scheidet er aus und du bekommst 50 Münzen.' },
          { img: '/guides/paper2-trail.webp', alt: 'Spieler außerhalb seines Landes mit blauer Linie und einem Gegner in der Nähe', cap: 'Eine lange Linie ist gefährlich: Der Gegner ist nah und der Bildschirm leuchtet rot.' },
          { p: 'Am Anfang gibt es ein kurzes Training mit sechs Schritten. Mach es beim ersten Mal zu Ende, dafür bekommst du 100 Münzen.' },
        ] },
        { h: 'Steuerung', blocks: [
          { table: [['Aktion', 'PC', 'Handy'], ['Richtung', 'Pfeiltasten oder WASD', 'Stick'], ['Pause', 'Esc', 'Pause-Taste'], ['Ton aus', 'M', 'In den Einstellungen']] },
        ] },
        { h: 'Modi und Welten', blocks: [
          { ul: ['Klassisch: Hol dir die Hälfte der Karte und du gewinnst.', '3-Minuten-Rennen: Wer am Ende das größte Land hat, gewinnt.', 'Überleben: Wer ausscheidet, kommt nicht zurück. Der Letzte gewinnt.'] },
          { table: [['Welt', 'Ab', 'Besonderheit'], ['Königreich', 'Anfang', 'Keine Überraschungen'], ['Wald', 'Anfang', 'Bäume stehen im Weg'], ['Eis', 'Level 2', 'Du drehst langsamer'], ['Wüste', 'Level 3', 'Stürme bremsen alle'], ['Weltraum', 'Level 5', 'Alle sind schneller, mehr Kräfte'], ['Vulkan', 'Level 8', 'Lava verbrennt dich']] },
          { img: '/guides/paper2-menu.webp', alt: 'Menü von King Territory mit Modus, Welt, Karte und Schwierigkeit', cap: 'Im Menü wählst du Modus, Welt, Karte und Schwierigkeit.' },
        ] },
        { h: 'Spezialkräfte', blocks: [{ ul: ['Tempo: gut für den Rückweg nach einer langen Tour.', 'Schild: schützt deine Linie einmal.', 'Geist: Du gehst sicher über Linien.', 'Magnet: zieht Münzen an.'] }] },
        { h: 'Mit Freunden spielen', blocks: [{ p: 'Unter „Online“ kannst du einen privaten Raum öffnen und den Code mit fünf Zeichen verschicken. Oder du nimmst das schnelle Spiel und kommst in einen offenen Raum. Es passen sechs Spieler hinein. Geht der Gastgeber, endet der Raum für alle.' }] },
        { h: 'Tipps', blocks: [{ ul: ['Hol dir kleine Flächen direkt nacheinander. Mehrere in fünf Sekunden geben eine Combo und doppelte Münzen.', 'Geh nur weit hinaus, wenn niemand in der Nähe ist.', 'Greife die Linie eines Gegners von der Seite an, wenn er weit von seinem Land weg ist.', 'Wachse zuerst am Rand entlang. Von dort kann niemand kommen.'] }] },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [['Brauche ich Internet?', 'Für das Spiel mit Freunden ja. In den normalen Modi spielst du gegen den Computer.'], ['Wofür sind die Münzen?', 'Für Farben, Muster, Augen und Linien im Laden. Sie ändern nur das Aussehen.']],
    },
    en: {
      title: 'King Territory: claim the map before they cut your line',
      description: 'A guide to King Territory: three modes, six worlds, power-ups, playing with friends, and safe ways to capture land. Free in your browser.',
      lead: 'You own a small patch of land, and beyond it lies the whole map. Go out, draw a line and come back, and everything you circled is yours. While you are outside, though, that line is your weak spot.',
      sections: [
        { h: 'The idea', blocks: [
          { p: 'Leave your coloured land and you draw a line behind you. Return home to claim the area inside it. If someone cuts your line before you get back, you lose. Cut someone else’s and they are out, and you earn 50 coins.' },
          { img: '/guides/paper2-trail.webp', alt: 'A player outside his land with a blue line behind him and a rival nearby', cap: 'A long line is dangerous: a rival is close and the screen glows red.' },
          { p: 'The game opens with a short six-step lesson. Finish it the first time, because it pays 100 coins.' },
        ] },
        { h: 'Controls', blocks: [
          { table: [['Action', 'Computer', 'Phone'], ['Direction', 'Arrow keys or WASD', 'Stick'], ['Pause', 'Esc', 'Pause button'], ['Mute', 'M', 'In the settings']] },
        ] },
        { h: 'Modes and worlds', blocks: [
          { ul: ['Classic: own half of the map to win.', '3-minute race: whoever has the most land when time runs out wins.', 'Survival: no coming back after you are out. The last one standing wins.'] },
          { table: [['World', 'Unlocks at', 'What is different'], ['Kingdom', 'Start', 'No surprises'], ['Forest', 'Start', 'Trees block the way'], ['Ice', 'Level 2', 'Slower turning'], ['Desert', 'Level 3', 'Storms slow everyone'], ['Space', 'Level 5', 'Everyone is faster, more power-ups'], ['Volcano', 'Level 8', 'Lava burns on contact']] },
          { img: '/guides/paper2-menu.webp', alt: 'King Territory menu with mode, world, map and bot difficulty', cap: 'The menu lets you pick the mode, world, map and bot difficulty.' },
        ] },
        { h: 'Power-ups', blocks: [{ ul: ['Speed: gets you home from a long trip.', 'Shield: saves your line from being cut once.', 'Ghost: lets you cross lines safely.', 'Magnet: pulls coins towards you.'] }] },
        { h: 'Playing with friends', blocks: [{ p: 'Open the online tab, create a private room and send its five-character code, or choose quick play to join an open room. A room holds six players. If the host leaves, it ends for everyone.' }] },
        { h: 'Tips', blocks: [{ ul: ['Take small areas one after another. Several captures within five seconds give you a combo and double coins.', 'Only go far out when the space around you is empty.', 'Attack a rival’s line from the side while they are far from home.', 'Expand along the edge first, since nobody can come at you from there.'] }] },
      ],
      faqTitle: 'Questions and answers',
      faq: [['Do I need the internet?', 'Playing with friends needs a connection. In the normal modes you play against bots.'], ['What are coins for?', 'Colours, patterns, eyes and trails in the shop. They change how you look and give no advantage.']],
    },
  },
  blockblast: {
    ar: {
      title: 'ألغاز الملك: كيف تصنع كومبو طويلًا',
      description: 'دليل ألغاز الملك: حساب النقاط والكومبو، والأوضاع الأربعة، ومتى تستخدم التراجع وإعادة القطع، وخطط لإبقاء اللوحة مفتوحة. العب مجانًا في المتصفح.',
      lead: 'لوحة من ثمانية صفوف وثمانية أعمدة، وثلاث قطع في كل مرة، ولا وقت يلاحقك. تبدو هادئة، لكن كل قطعة تضعها في مكان خاطئ ستندم عليها بعد خمس خطوات.',
      sections: [
        { h: 'كيف تلعب', blocks: [
          { p: 'اسحب قطعة من الصينية وضعها على اللوحة. عندما يمتلئ صف أو عمود كامل يختفي ويفسح لك المكان. تنتهي الجولة عندما لا تجد أي قطعة من الصينية مكانًا لها. القطع لا تدور، فخطط للشكل كما هو.' },
          { img: '/guides/blockblast-board.webp', alt: 'لوحة ثمانية في ثمانية وعليها قطع حمراء وزرقاء وصينية القطع', cap: 'اللوحة والصينية، والأزرار فوقها للتراجع والتلميح.' },
          { p: 'على الحاسب تستطيع اللعب بلوحة المفاتيح: اختر القطعة بالأرقام 1 إلى 3، وحرّكها بالأسهم، واضغط Enter.' },
        ] },
        { h: 'النقاط والكومبو', blocks: [
          { table: [['ما تفعله', 'النقاط'], ['كل مكعب تضعه', '10'], ['صف أو عمود كامل', '100'], ['كل خط إضافي في الحركة نفسها', '150']] },
          { p: 'إذا مسحت خطًا في كل حركة متتالية يبدأ الكومبو: الحركة الثانية ×2، والثالثة ×3، وحتى ×9. حركة واحدة بلا مسح تعيده إلى البداية. لذلك خطّان في حركتين متتاليتين أفضل من خطين بينهما حركة فارغة.' },
        ] },
        { h: 'الأوضاع', blocks: [
          { ul: ['عادي: بلا وقت، العب حتى تمتلئ اللوحة.', 'تحدي اليوم: القطع نفسها لكل اللاعبين.', 'الوضع الزمني: 60 ثانية فقط.', 'تحدي المئة قطعة: ضع مئة قطعة لتفوز.'] },
          { img: '/guides/blockblast-menu.webp', alt: 'قائمة ألغاز الملك وفيها لعب جديد وتحدي اليوم والوضع الزمني', cap: 'أربعة أوضاع، وثلاث مهام جديدة كل يوم.' },
        ] },
        { h: 'نصائح', blocks: [{ ul: ['اترك دائمًا مربعًا فارغًا بحجم 3×3 للقطع الكبيرة.', 'انظر إلى القطع الثلاث معًا قبل أن تضع الأولى. الترتيب يغيّر كل شيء.', 'لا تترك فراغات مفردة محاطة بالمكعبات، فنادرًا ما تجد ما يملؤها.', 'لديك ثلاث محاولات تراجع وإعادة توليد واحدة في الجولة. احفظ الإعادة للحظة التي تكاد تخسر فيها.', 'جهّز خطين ينقصهما مكعب واحد، ثم امسحهما في حركتين متتاليتين.'] }] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [['هل تُحفظ جولتي إذا أغلقت اللعبة؟', 'نعم، زر «متابعة الجولة» يعيدك إلى حيث توقفت على الجهاز نفسه.'], ['هل أستطيع تدوير القطع؟', 'لا، وهذا جزء من اللغز.']],
    },
    de: {
      title: 'King Blocks: So gelingt dir eine lange Combo',
      description: 'Anleitung für King Blocks: Punkte und Combo, vier Modi, wann du Rückgängig und neue Steine nutzt und wie dein Feld offen bleibt. Kostenlos im Browser spielen.',
      lead: 'Ein Feld mit acht Reihen und acht Spalten, immer drei Steine und keine Uhr. Das klingt ruhig. Aber jeden falsch gesetzten Stein bereust du fünf Züge später.',
      sections: [
        { h: 'So wird gespielt', blocks: [
          { p: 'Ziehe einen Stein auf das Feld. Ist eine ganze Reihe oder Spalte voll, verschwindet sie und du hast wieder Platz. Die Runde endet, wenn keiner deiner Steine mehr passt. Drehen kannst du die Steine nicht, plane also mit ihrer Form.' },
          { img: '/guides/blockblast-board.webp', alt: 'Acht mal acht Feld mit roten und blauen Steinen und der Ablage', cap: 'Das Feld und die Ablage, darüber die Tasten für Rückgängig und Hinweis.' },
          { p: 'Am PC geht es auch mit der Tastatur: Wähle den Stein mit 1 bis 3, bewege ihn mit den Pfeiltasten und drücke Enter.' },
        ] },
        { h: 'Punkte und Combo', blocks: [
          { table: [['Aktion', 'Punkte'], ['Jeder gesetzte Würfel', '10'], ['Volle Reihe oder Spalte', '100'], ['Jede weitere Linie im selben Zug', '150']] },
          { p: 'Löschst du in jedem Zug eine Linie, beginnt die Combo: Der zweite Zug zählt ×2, der dritte ×3, bis ×9. Ein Zug ohne Linie setzt sie zurück. Zwei Linien direkt nacheinander sind also besser als zwei Linien mit einer Pause.' },
        ] },
        { h: 'Die Modi', blocks: [
          { ul: ['Klassisch: ohne Uhr, bis das Feld voll ist.', 'Tagesherausforderung: dieselben Steine für alle Spieler.', 'Zeitmodus: nur 60 Sekunden.', '100 Steine: Setze hundert Steine und du gewinnst.'] },
          { img: '/guides/blockblast-menu.webp', alt: 'Menü von King Blocks mit neuem Spiel, Tagesherausforderung und Zeitmodus', cap: 'Vier Modi und jeden Tag drei neue Aufgaben. Das Menü ist auf Arabisch.' },
        ] },
        { h: 'Tipps', blocks: [{ ul: ['Lass immer ein freies Quadrat von 3×3 für große Steine.', 'Schau dir alle drei Steine an, bevor du den ersten setzt. Die Reihenfolge ist wichtig.', 'Vermeide einzelne leere Felder zwischen Steinen. Sie lassen sich schwer füllen.', 'Pro Runde kannst du dreimal zurück und einmal neue Steine holen. Hebe die neuen Steine für den Notfall auf.', 'Bereite zwei Linien vor, denen nur ein Würfel fehlt. Lösche sie dann direkt nacheinander.'] }] },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [['Wird meine Runde gespeichert?', 'Ja, auf demselben Gerät kannst du später im Menü weiterspielen.'], ['Kann ich Steine drehen?', 'Nein, das gehört zum Rätsel.']],
    },
    en: {
      title: 'King Blocks: how to build a long combo',
      description: 'A guide to King Blocks: points and combos, the four modes, when to use undo and new pieces, and how to keep your board open. Free in your browser.',
      lead: 'An eight-by-eight board, three pieces at a time and no clock chasing you. It looks calm, but every piece you put in the wrong place will haunt you five moves later.',
      sections: [
        { h: 'How to play', blocks: [
          { p: 'Drag a piece from the tray onto the board. When a full row or column is filled it disappears and frees up space. The round ends when none of your pieces fit. Pieces do not rotate, so plan for the shape as it is.' },
          { img: '/guides/blockblast-board.webp', alt: 'Eight by eight board with red and blue pieces and the tray', cap: 'The board and tray, with undo and hint buttons above.' },
          { p: 'On a computer you can use the keyboard: pick a piece with 1 to 3, move it with the arrow keys and press Enter.' },
        ] },
        { h: 'Points and combos', blocks: [
          { table: [['What you do', 'Points'], ['Each cube you place', '10'], ['A full row or column', '100'], ['Each extra line in the same move', '150']] },
          { p: 'Clear a line on every move and the combo starts: the second move counts ×2, the third ×3, all the way to ×9. One move without a line resets it. That makes two lines in back-to-back moves better than two lines with a gap between them.' },
        ] },
        { h: 'The modes', blocks: [
          { ul: ['Classic: no clock, play until the board is full.', 'Daily challenge: the same pieces for every player.', 'Timed: just 60 seconds.', '100 pieces: place a hundred pieces to win.'] },
          { img: '/guides/blockblast-menu.webp', alt: 'King Blocks menu with new game, daily challenge and timed mode', cap: 'Four modes, plus three new tasks a day. The menu is in Arabic.' },
        ] },
        { h: 'Tips', blocks: [{ ul: ['Always keep an empty 3×3 square for the big pieces.', 'Look at all three pieces before you place the first. The order changes everything.', 'Avoid single empty squares boxed in by cubes; few pieces can fill them.', 'You get three undos and one new set of pieces per round. Save the new set for when you are about to lose.', 'Prepare two lines that each need one cube, then clear them in consecutive moves.'] }] },
      ],
      faqTitle: 'Questions and answers',
      faq: [['Is my round saved if I close the game?', 'Yes, on the same device you can continue from the menu.'], ['Can I rotate the pieces?', 'No, that is part of the puzzle.']],
    },
  },
}
