/* ==================== i18n: Arabic (RTL) + English (LTR) ==================== */
(function(){
  const DICT = {
 "اسحب البطاقة من يدك إلى نصف ساحتك لإطلاقها. تمتلئ اليد بـ4 بطاقات والبطاقة القادمة تظهر بجانبها. اجمع 3 تيجان بتدمير أبراج الخصم قبل انتهاء الوقت، وإكسير يلزمك لإنفاق البطاقات. اضغط على «معركة» لاختيار ضد الذكاء (سهل / متوسط / أسطوري) أو أونلاين عبر Socket.io.": "Drag a card from your hand onto your half of the arena to deploy it. Your hand holds 4 cards with the next card shown beside it. Collect 3 crowns by destroying enemy towers before time runs out, and spend Elixir to play cards. Press «Battle» to play vs AI (Easy / Medium / Legendary) or Online via Socket.io.",
 "لديك 19 وحدة ومبنى (فارس، عملاق، رامية سهام، تنين، برج الجحيم...)، 4 أبطال Champions بقدرات خارقة، و7 تعويذات. اضغط زر (i) على أي بطاقة لرؤية معلوماتها وإحصاءاتها، ورقِّ بطاقاتك بالذهب أو اختر 8 بطاقات لتشكيلتك (بحد أقصى بطل واحد).": "You have 19 troops & buildings (Knight, Giant, Archers, Dragon, Inferno Tower...), 4 Champions with special abilities, and 7 spells. Tap the (i) button on any card to see its info and stats, upgrade your cards with gold, or pick 8 cards for your deck (max 1 Champion).",
 "تقدّم في طريق الكؤوس عبر 7 ساحات: معسكر التدريب، حفرة العظام، وادي السحر، ورشة البنّاء، القمة المتجمدة، الساحة الملكية، والساحة الأسطورية. كل ساحة تفتح بطاقات جديدة وتغيّر أرضية المعركة. عند 1100 كأس يُفتح دوري الأساطير بـ6 رتب.": "Progress along the Trophy Road through 7 arenas: Training Camp, Bone Pit, Spell Valley, Builder's Workshop, Frozen Peak, Royal Arena, and Legendary Arena. Each arena unlocks new cards and changes the battlefield. At 1100 trophies the Legendary League opens with 6 ranks.",
 "جرّب جنون الإكسير، سقوط الجنود العشوائي، الموت المفاجئ، السحب العشوائي، الإكسير السباعي 7x، معركة المرايا، صراع الإكسير في المنتصف، وطور التاتش داون — ضد الذكاء أو أونلاين! كل فوز يقرّبك من صندوق البطولة.": "Try Elixir Madness, Random Troop Drop, Sudden Death, Random Draft, 7x Elixir, Mirror Battle, Elixir Clash in the Center, and Touchdown Mode — vs AI or Online! Every win brings you closer to the Championship Chest.",
 "الأبطال الأربعة: الفارس الصغير، الفارس الذهبي، ملكة الرماة، وملك البرابرة. عند نشر بطل تظهر أزرار قدرته الخارقة فوق شريط الإكسير — اضغطها لتفعيل الاندفاع أو التخفي أو الزلزال في اللحظة المناسبة!": "The four Champions: Little Prince, Golden Knight, Archer Queen, and Barbarian King. When you deploy a Champion, their special ability button appears above the Elixir bar — press it to trigger the dash, cloak, or earthquake at the right moment!",
 "في تبويب القبيلة يمكنك الدردشة، طلب البطاقات، التبرع بالذهب، وتحدي زملائك ودياً. زر سجل المعارك يعرض نتائج آخر 20 معركة، وزر الإعدادات يتيح تغيير اسمك والصوت. حظاً موفقاً أيها القائد!": "In the Clan tab you can chat, request cards, donate gold, and challenge clanmates to a friendly battle. The Battle Log button shows your last 20 battles, and Settings lets you change your name and sound. Good luck, Commander!",
 "أكمل المهام اليومية (زر اللفافة الذهبي) واجمع 100 نقطة لصندوق المهام الملكي. لا تنسَ Pass Royale، وجوائز الدخول المتتالية 7 أيام من المتجر، والهدية اليومية، وصناديق الفوز!": "Complete Daily Quests (golden scroll button) and collect 100 points for the Royal Quest Chest. Don't forget Pass Royale, the 7-Day Login Rewards in the Shop, the Daily Gift, and Victory Chests!",
 "أهلاً أيها القائد! أنت الآن في مملكتك: اجمع البطاقات، طوّرها، وتنافس في الساحات السبع للوصول إلى دوري الأساطير. هذا الدليل السريع سيعلّمك كل شيء في أقل من دقيقة.": "Welcome, Commander! This is your kingdom: collect cards, upgrade them, and compete through the 7 arenas to reach the Legendary League. This quick guide teaches you everything in under a minute.",
 "اختر بطاقة من كل زوج والبطاقة الأخرى تذهب للخصم — أونلاين بتشكيلة عشوائية من 8 بطاقات": "Pick one card from each pair and the other goes to your opponent — online with a random 8-card deck",
 "يُفتح عند 1100 كأس (الساحة الأسطورية). 3 انتصارات متتالية تمنح خطوة ذهبية تحمي كؤوسك!": "Unlocks at 1100 trophies (Legendary Arena). 3 wins in a row grant a Golden Step that protects your trophies!",
 "🏆 نصيحة ملكية: الفوز بمباراتين متتاليتين يمنحك تيجان Pass Royale ونقاط مهام إضافية.": "🏆 Royale Tip: Winning two matches in a row gives you Pass Royale Crowns and additional Quest Points.",
 "🐉 نصيحة ملكية: الوحدات الجوية مثل التنين الصغير لا تستطيع الوحدات الأرضية إصابتها.": "🐉 Royal Tip: Air units, such as the Little Dragon, cannot be hit by ground units.",
 "🏰 نصيحة ملكية: استخدم القدرة الخارقة للأبطال في اللحظة المناسبة لقلب المعركة!": "🏰 Royal Tip: Use your heroes' super ability at the right moment to turn the battle!",
 "أكمل المهام واجمع النقاط لتحصل على صندوق المهام الملكي مجاناً عند 100 نقطة.": "Complete quests and collect points to get the Royal Quest Chest for free at 100 points.",
 "🧪 نصيحة ملكية: جرّب تشكيلاتك بحرية في معسكر التدريب الحر من تبويب البطاقات.": "🧪 Royal Tip: Experiment with your formations freely in the Free Training Camp from the Cards tab.",
 "برج الملك فقط! أول من يدمّر برج الخصم يسجل تاتش داون ويفوز — إكسير مضاعف": "King's Tower only! First to destroy the enemy King Tower scores a touchdown and wins — double Elixir",
 "تحتاج تشكيلة من 8 بطاقات للعب أونلاين — أكمل تشكيلتك من تبويب البطاقات.": "You need an 8-card deck to play online — complete your deck from the Cards tab.",
 "🔥 نصيحة ملكية: أطلق الكرة النارية على تجمع الأعداء لتحصل على أفضل قيمة!": "🔥 Royal Tip: Shoot the fireball into the enemy group to get the best value!",
 "🛡️ نصيحة ملكية: الفارس المدرع وحده لا يكفي — ادعم هجومك برامية السهام.": "🛡️ Royal Tip: An armored knight alone is not enough — support your attack with an archer.",
 "👑 نصيحة ملكية: احتفظ بالإكسير للهجوم المضاد ولا تصرفه كله دفعة واحدة!": "👑 Royal Tip: Save elixir for counterattack and don't spend it all at once!",
 "إكسير 7x طوال المباراة! أطلق العنان لبطاقاتك في معركة سريعة ومجنونة": "7x Elixir for the whole match! Unleash all your cards in a wild, fast battle",
 "⚡ نصيحة ملكية: راقب الإكسير المزدوج في آخر دقيقة — إنها لحظة الحسم!": "⚡ Royal tip: Watch for double elixirs at the last minute — it's the moment of the moment!",
 "الخصم يلعب بنفس تشكيلتك ومستويات بطاقاتك — النسخة المرآتية منك!": "Your opponent plays your exact deck and card levels — a mirror copy of you!",
 "قبيلة محلية للاعبين. يمكنك الدردشة وطلب البطاقات والتحدي الودي.": "A local clan for players. You can chat, request cards, and play friendly battles.",
 "يُفتح دوري الأساطير عند الوصول إلى 1100 كأس (الساحة الأسطورية).": "The Legendary League unlocks at 1100 trophies (Legendary Arena).",
 "أحسنت! استلمت صندوق المهام الملكي اليوم — عد غداً لمهام جديدة.": "Well done! You claimed today's Royal Quest Chest — come back tomorrow for new quests.",
 "كل 12 ثانية تسقط مظلات بجندي مجاني لكل لاعب عند منتصف الجسور": "Every 12 seconds free troops parachute in for both players at the bridges",
 "من يسيطر على منتصف الساحة كل 4 ثوانٍ يحصل على +2 إكسير فوري!": "Control the middle of the arena every 4 seconds to gain +2 Elixir instantly!",
 "قائمة الأصدقاء قريباً — جرّب التحدي الودي من تبويب القبيلة!": "Friends list coming soon — try a friendly challenge from the Clan tab!",
 "إكسير 2x من البداية، و3x في آخر دقيقة، ومعارك سريعة ومكثفة": "2x Elixir from the start, 3x in the last minute — fast and intense battles",
 "توليد 4 مهام عشوائية جديدة · تحتفظ بنقاط المهام الحالية": "Generate 4 new random quests · your quest points are kept",
 "✨ خطوة ذهبية! حماية من خسارة الكؤوس في المباراة القادمة": "✨ Golden step! Protection from losing cups in the next match",
 "🎉 وصلت إلى 100 نقطة! استلم صندوق المهام الملكي مجاناً.": "🎉 You reached 100 points! Claim the Royal Quest Chest for free.",
 "ادخل طابور المطابقة وابحث عن خصم حقيقي عبر Socket.io.": "Join the matchmaking queue and play with real players via Socket.io.",
 "دقيقتان فقط بإكسير 2x، وأول برج يُدمَّر يحسم المعركة": "Only 2 minutes with 2x Elixir — the first tower destroyed wins the match",
 "كل البطاقات (اضغط (i) للمعلومات / الترقية / اختيار)": "All Cards (tap (i) for info / upgrade / pick)",
 "تقدّم عبر الساحات السبع وافتح البطاقات والمكافآت": "Progress through the 7 arenas and unlock cards & rewards",
 "عد غداً لمواصلة السلسلة والحصول على مكافأة أكبر!": "Come back tomorrow to continue your streak for a bigger reward!",
 "مكافآت الموسم الحالية. اربح المعارك لرفع التقدم.": "Current season rewards. Win battles to progress.",
 "الجواهر تُمنح حالياً من Pass Royale والمكافآت.": "Gems are currently granted through Pass Royale and rewards.",
 "استخدم زر التحدي الودي للتدريب مع الأصدقاء.": "Use the Friendly Battle button to practice with friends.",
 "افتحه من خانات الصناديق في القائمة الرئيسية": "Open it from the chest slots in the main menu",
 "ادخل كل يوم لتحصل على مكافآت متتالية أكبر!": "Log in every day for bigger consecutive rewards!",
 "البطل الأسطوري المطلق (Ultimate Champion)": "Ultimate Champion",
 "الموت المفاجئ: أول برج مدمَّر حسم المعركة": "Sudden Death: first tower destroyed wins",
 "6 رتب ملكية · خطوات ذهبية · أبطال العالم": "6 royal ranks · Golden steps · World Top 10",
 "صراع التيجان | Crown Clash · الإصدار 1.0": "Clash of Crowns | Crown Clash · Version 1.0",
 "مرحباً بك في صراع التيجان | Crown Clash!": "Welcome to Crown Clash!",
 "تدرّب واكسب الذهب والكؤوس ضد الكمبيوتر.": "Practice and earn gold and trophies against the computer.",
 "لعب الأونلاين يحتاج تشغيل الخادم أولاً.": "Online play requires the server to be running first.",
 "🧪 معسكر التدريب الحر (Training Sandbox)": "🧪 Free Training Sandbox",
 "30 بطاقة: وحدات ومبانٍ وأبطال وتعويذات": "30 Cards: Troops, Buildings, Champions & Spells",
 "الأونلاين غير متاح. شغّل الخادم أولاً:": "Online is not available. Start the server first:",
 "فاز أول من دمّر برجاً في الوقت الإضافي": "First tower destroyed in Overtime wins",
 "✨ الخطوة الذهبية حمت كؤوسك من الخسارة!": "✨ The golden step protected your trophies from losing!",
 "تجهيز الساحات السبع ودوري الأساطير...": "Preparing 7 arenas and the Legendary League...",
 "طريق الكؤوس - الساحة 1: معسكر التدريب": "Path of Cups - Arena 1: Training Camp",
 "📅 جوائز الدخول اليومية (7 Days Login)": "📅 Daily Login Rewards (7 Days)",
 "اخض أول معركة لك وستظهر نتيجتها هنا!": "Play your first battle and its result will appear here!",
 "الوقت الإضافي! أول برج يُدمَّر يفوز": "Overtime! First tower destroyed wins",
 "⚡ الخصم يسيطر على المنتصف! +2 إكسير": "⚡ Opponent controls the center! +2 Elixir",
 "⚡ فريقك يسيطر على المنتصف! +2 إكسير": "⚡ Your team controls the center! +2 Elixir",
 "🏆 صندوق البطولة الأسطوري: 400 ذهب +": "🏆 Legendary Tournament Chest: 400 Gold+",
 "الساحة الأسطورية (Legendary Arena)": "Legendary Arena",
 "تجهيز المهام اليومية والفعاليات...": "Preparing daily quests and events...",
 "خانات الصناديق ممتلئة — حصلت على +": "Chest slots are full — you got +",
 "اختر 8 بطاقات (بحد أقصى بطل واحد)": "Choose 8 cards (max 1 Champion)",
 "بطاقات لإكمال التشكيلة (٨ بطاقات)": "Cards to complete the deck (8 cards)",
 "دمّر 5 أبراج للخصم (اجمع 5 تيجان)": "Destroy 5 enemy towers (collect 5 crowns)",
 "مسار الرتب الملكية ومكافآت الصعود": "Royal ranks path & promotion rewards",
 "ورشة البنّاء (Builder's Workshop)": "Builder's Workshop",
 "التشكيلة (اضغط لتعديل البطاقات)": "Deck (tap to edit cards)",
 "المتحدي الثالث (Challenger III)": "Challenger III",
 "انسحاب من المعركة (تُحسب خسارة)": "Surrender (counts as a loss)",
 "جاري البحث عن لاعبين آخرين... (": "Searching for other players... (",
 "مرحباً بك في قبيلة فرسان العرب!": "Welcome to the Arab Knights clan!",
 "هل تريد الانسحاب؟ ستُحسب خسارة.": "Do you want to surrender? It will count as a loss.",
 "اختر 4 بطاقات على الأقل للقتال": "Choose at least 4 cards to fight",
 "استخدم 10 تعويذات أثناء القتال": "Cast 10 spells during battles",
 "المتحدي الثاني (Challenger II)": "Challenger II",
 "احصل على ذهب مجاني مرة كل يوم": "Get free gold once every day",
 "البطل الكبير (Grand Champion)": "Grand Champion",
 "جاري البحث عن لاعبين آخرين...": "Searching for other players...",
 "حصلت على صندوق المهام الملكي!": "You got the Royal Quest Chest!",
 "معسكر التدريب (Training Camp)": "Training Camp",
 "هل تريد الانسحاب؟ سيفوز خصمك.": "Do you want to surrender? Your opponent will win.",
 "اطلب البطاقات وتبرع لزملائك.": "Request cards and donate to your clanmates.",
 "الساحات السبع ودوري الأساطير": "The 7 Arenas & Legendary League",
 "الساحة الملكية (Royal Arena)": "Royal Arena",
 "القمة المتجمدة (Frozen Peak)": "Frozen Peak",
 "المتحدي الأول (Challenger I)": "Challenger I",
 "انتهى الوقت الإضافي بالتعادل": "Overtime ended in a draw",
 "انتهى الوقت بفارق في التيجان": "Time ran out — decided by crowns",
 "ثم افتح اللعبة من نفس الخادم": "Then open the game from the same server",
 "جاري تجهيز الساحة الملكية...": "Preparing the royal arena...",
 "🌐 لعب أونلاين (1 ضد 1 مباشر)": "🌐 Play Online (2v2)",
 "البطاقات المفتوحة (Unlocks)": "Unlocked Cards",
 "تحتاج 8 بطاقات للعب أونلاين": "You need 8 cards to play online",
 "تحميل صور البطاقات الـ30...": "Loading 30 card artworks...",
 "تستهدف المباني والأبراج فقط": "Targets buildings & towers only",
 "تم تدمير البرج الملكي للخصم": "The enemy King's Tower was destroyed",
 "دخول شاشة الدوري والمتصدرين": "Open League & Leaderboard",
 "افتح قائمة المهام لاستلامه": "Open the Quests menu to claim it",
 "تحتفظ بنقاط المهام الحالية": "Retains current quest points",
 "توليد 4 مهام عشوائية جديدة": "Generate 4 new random tasks",
 "صراع التيجان | Crown Clash": "Clash of Crowns | Crown Clash",
 "طريق الكؤوس والساحات السبع": "Trophy Road & the 7 Arenas",
 "⚔️ تحدي دوري الأساطير (AI)": "⚔️ Legendary League Challenge (AI)",
 "🏰 مظهر البرج (Tower Skins)": "🏰 Tower Skins",
 "📜 المهام اليومية والتحديات": "📜 Daily Quests & Challenges",
 "انشر 10 بطاقات في المعارك": "Deploy 10 cards in battles",
 "تبرعت بـ 50 ذهب للقبيلة 🎁": "Donated 50 gold to the clan 🎁",
 "خُض 3 معارك في أي طور لعب": "Play 3 battles in any mode",
 "صندوق المهام الملكي جاهز!": "Royal Quest Chest is ready!",
 "لا توجد معارك مسجّلة بعد.": "No battles recorded yet.",
 "لم تُحتسب كؤوس أو مكافآت.": "No trophies or rewards counted.",
 "مرحباً بك في صراع التيجان": "Welcome to Clash of Crowns",
 "وادي السحر (Spell Valley)": "Spell Valley",
 "⚡ صراع الإكسير في المنتصف": "⚡ Elixir Clash in the Center",
 "👑 دوري الأساطير (Leagues)": "👑 Legendary League (Leagues)",
 "انتهى معسكر التدريب الحر": "Free Training ended",
 "تم تجديد المهام اليومية!": "Daily quests rerolled!",
 "كل بطاقاتك في أقصى مستوى": "All your cards are at max level",
 "اربح مباراتين متتاليتين": "Win 2 battles in a row",
 "استلام المكافأة المتاحة": "Receive the available bonus",
 "الأبطال والقدرة الخارقة": "Champions & Super Abilities",
 "المهام اليومية والجوائز": "Daily Quests & Rewards",
 "انشر 3 مباني في المعارك": "Deploy 3 buildings in battles",
 "جاري تحميل صراع التيجان": "Loading Clash of Crowns",
 "صراع الإكسير في المنتصف": "Elixir Clash in the Center",
 "مباراة ودية — بدون كؤوس": "Friendly match — no trophies",
 "🏆 أبطال العالم (Top 10)": "🏆 World Top 10",
 "أفضل كؤوس الموسم: 1100": "Best season trophies: 1100",
 "المعركة على وشك البدء!": "The battle is about to begin!",
 "انسحب الخصم من المعركة": "Your opponent surrendered",
 "حفرة العظام (Bone Pit)": "Bone Pit",
 "فعّل قدرة البطل 3 مرات": "Activate a Champion ability 3 times",
 "مكافأة الدخول اليومية!": "Daily Login Reward!",
 "من 4: اختر بطاقة لنفسك": "From 4: Choose a card for yourself",
 "⚡ جنون الإكسير المضاعف": "⚡ Elixir Madness",
 "🎲 سقوط الجنود العشوائي": "🎲 Random Troop Drop",
 "📖 دليل اللعبة التفاعلي": "📖 Interactive Game Guide",
 "🔄 تجديد المهام اليومية": "🔄 Reroll Daily Quests",
 "اضغط لفتح طريق الكؤوس": "Tap to open Trophy Road",
 "البطل الأسطوري المطلق": "Ultimate Champion",
 "الكرة النارية المطورة": "Upgraded fireball",
 "انسحب أحد أفراد فريقك": "A teammate surrendered",
 "انشر بطلين في المعارك": "Deploy 2 Champions in battles",
 "بطاقات للبيع (بالذهب)": "Cards for Sale (Gold)",
 "وحدة قتال قريبة المدى": "Melee ground unit",
 "⭐ نقاط المهام اليومية": "⭐ Daily Quest Points",
 "👑 تحدي السحب العشوائي": "👑 Random Draft Challenge",
 "🔥 معركة الموت المفاجئ": "🔥 Sudden Death",
 "🤖 ضد الذكاء الاصطناعي": "🤖 vs AI",
 "أطلب بطاقات للدعم! 🙏": "Requesting cards for support! 🙏",
 "تحتاج 50 ذهب للتبرع.": "You need 50 gold to donate.",
 "تسحق الوحدات الأرضية": "Crushes ground troops",
 "جاري البحث عن خصم...": "Searching for an opponent...",
 "دليل اللعبة التفاعلي": "Interactive Game Guide",
 "رامية السهام المطورة": "Upgraded archer",
 "طريق الكؤوس - الساحة": "Road of Cups - Arena",
 "طريق الكؤوس والساحات": "Trophy Road & Arenas",
 "لا توجد مكافأة جاهزة": "No reward available",
 "⚠️ نزول جندي عشوائي!": "⚠️ Random troop drop!",
 "🏆 · الخطوات الذهبية:": "🏆 · Golden steps:",
 "💨 الإكسير السباعي 7x": "💨 7x Elixir",
 "الانسحاب من المعركة": "Surrender Battle",
 "التشكيلة مكتملة 8/8": "The lineup is 8/8 complete",
 "تم استلام الصندوق ✓": "Chest claimed ✓",
 "تم تفعيل برج الملك!": "The King's Tower has been activated!",
 "جرّب بطاقاتك بحرية!": "Test your cards freely!",
 "راكب الخنزير المطور": "Upgraded pig rider",
 "سلسلة دخول متواصلة:": "Continuous entry series:",
 "صندوق المهام الملكي": "Royal Quest Chest",
 "محارب البيكا المطور": "Developed pika warrior",
 "مغلق (يحتاج 1100 🏆)": "Locked (needs 1100 🏆)",
 "مهام جديدة بانتظارك": "New quests await you",
 "⚔️ اختر وضع المعركة": "⚔️ Choose Battle Mode",
 "✨ · سلسلة انتصارات:": "✨ · Winning streak:",
 "ابدأ المعركة ضد AI": "Start Battle vs AI",
 "اكتملت مهمة يومية!": "Daily quest completed!",
 "الإكسير السباعي 7x": "7x Elixir",
 "جيش الهياكل المطور": "Developed army of structures",
 "سيد العرش لورد كاي": "Lord of the throne, Lord Kai",
 "لم تدخل الدوري بعد": "Not in the League yet",
 "معسكر التدريب الحر": "Free Training Sandbox",
 "ملكة راميات السهام": "Archer Queen",
 "يوم — مكافأة اليوم": "Day — Bonus of the day",
 "0 / 100 نقطة مهام": "0 / 100 task points",
 "أفضل كؤوس الموسم:": "Best season trophies:",
 "الأحداث والتحديات": "Events & Challenges",
 "الفالكيري المطورة": "Valkyrie upgraded",
 "القبيلة والأصدقاء": "Clan & Friends",
 "انسحبت من المعركة": "You surrendered",
 "انشر 5 وحدات جوية": "Deploy 5 air units",
 "برج الجحيم المطور": "Inferno Tower Developer",
 "تم استلام اليوم ✓": "Claimed today ✓",
 "كيف تلعب المعركة؟": "How do you play a battle?",
 "🃏 مجموعة البطاقات": "🃏 Card Collection",
 "🏈 طور التاتش داون": "🏈 Touchdown Mode",
 "الإمبراطور زاروس": "Emperor Zaros",
 "الخطوات الذهبية:": "Golden steps:",
 "الذكاء الاصطناعي": "artificial intelligence",
 "الضرر في الثانية": "Damage per Second",
 "الملكي الكلاسيكي": "Classic Royal",
 "ترقيات أبطال · 🎁": "Hero Upgrades · 🎁",
 "رقِّ بطاقة واحدة": "Upgrade one card",
 "صندوق + 30 جوهرة": "Chest + 30 Gems",
 "وحدة بعيدة المدى": "Ranged unit",
 "🎁 الهدية اليومية": "🎁 Daily Gift",
 "🎪 الأحداث الخاصة": "🎪 Special Events",
 ": المعركة بدأت!": ": The battle has begun!",
 "البطاقة القادمة": "Next Card",
 "الساحرة مورغانا": "Witch Morgana",
 "القائد فاليريون": "Commander Valerion",
 "بطل بقدرة خارقة": "Champion with a special ability",
 "مجموعة البطاقات": "Card Collection",
 "🪞 معركة المرايا": "🪞 Mirror Battle",
 "30 بطاقة ترقية": "30 upgrade cards",
 "8 فعاليات خاصة": "8 Special Events",
 "ابدأ اللعب! ⚔️": "Start Playing! ⚔️",
 "استلام الصندوق": "Claim Chest",
 "الأحداث الخاصة": "Special Events",
 "الأميرة إيلينا": "Princess Elena",
 "البطل (Master)": "Master",
 "التبرع للقبيلة": "Clan Donation",
 "التجميد المطور": "Advanced Freezing",
 "الحطّاب الغاضب": "Lumberjack",
 "السهام الممطرة": "Arrows",
 "الضرر لكل نبضة": "Damage per Tick",
 "العملاق المطور": "Giant developer",
 "العودة للقائمة": "Back to Menu",
 "الفارس تانكريد": "Knight Tancred",
 "المتحدي الثالث": "Challenger III",
 "المتحدي الثاني": "Challenger II",
 "المكافآت: 0/10": "Rewards: 0/10",
 "المنافس رفاييل": "Rival Rafael",
 "المنطاد الحربي": "Balloon",
 "المهام اليومية": "Daily Quests",
 "تستدعي 3 غوبلن": "Spawns 3 Goblins",
 "تقفز فوق النهر": "Jumps over the river",
 "جاهز للاستلام!": "Ready to claim!",
 "خطوات ذهبية: 0": "Golden steps: 0",
 "يتطلب 100 نقطة": "Requires 100 points",
 "👑 صراع التيجان": "👑 Crown Clash",
 "👑 مكافأة ملكية": "👑 Royal Reward",
 "(الحد الأقصى)": "(maximum)",
 "استلم مكافأتك": "Claim your reward",
 "اكتب رسالة...": "Type a message...",
 "التشكيلة: 0/8": "Lineup: 0/8",
 "التنين الصغير": "Baby Dragon",
 "التنين المطور": "Dragon developer",
 "الحارس المدرع": "Guard",
 "الذهبي الملكي": "Royal Gold",
 "الساحر المطور": "The developed Wizard",
 "الغولم الصخري": "Golem",
 "الفارس الذهبي": "Golden Knight",
 "الفارس الصغير": "Little Prince",
 "الفارس المدرع": "Knight",
 "الفارس المطور": "The developed knight",
 "الكرة النارية": "Fireball",
 "اللعب أونلاين": "Play Online",
 "اللهب القرمزي": "Crimson Flame",
 "المتحدي الأول": "Challenger I",
 "المعركة بدأت!": "Battle started!",
 "المعركة تبدأ!": "Battle Start!",
 "الملكة أورورا": "Queen Aurora",
 "الموت المفاجئ": "Sudden Death",
 "الوقت الإضافي": "Extra time",
 "برميل الغوبلن": "Goblin Barrel",
 "تجمّد الأهداف": "Freezes enemies",
 "تم الاستلام ✓": "Claimed ✓",
 "تم فتح الساحة": "The arena has been opened",
 "تم فتح مرحلة:": "Stage opened:",
 "دردشة القبيلة": "Clan Chat",
 "دوري الأساطير": "Legendary League",
 "صندوق الجوائز": "Reward Chest",
 "غوبلن البرميل": "Barrel Goblin",
 "متابعة القتال": "Keep Fighting",
 "معركة أونلاين": "Online battle",
 "معركة المرايا": "Mirror Battle",
 "🌐 لعب أونلاين": "🌐 Playing Online",
 "📜 سجل المعارك": "📜 Battle Log",
 "🔇 الصوت مكتوم": "🔇 Sound Muted",
 "🔊 الصوت مفعّل": "🔊 Sound On",
 "استلام 100 💰": "Claim 100 💰",
 "استلام اليوم": "Received today",
 "البرق المطور": "Lightning developer",
 "البطل الكبير": "Grand Champion",
 "الجذع الخشبي": "The Log",
 "الفارس الضخم": "Mega Knight",
 "الملك أرثرون": "King Arthron",
 "انقطع اتصالك": "Your connection was lost",
 "تدفع الأعداء": "Knocks enemies back",
 "ترقيات أبطال": "Heroes Upgrades",
 "تعبير: تصفيق": "Emote: Clap",
 "تعذّر البحث:": "Unable to search:",
 "جنون الإكسير": "Elixir Madness",
 "خطوات ذهبية:": "Golden steps:",
 "راكب الخنزير": "Hog Rider",
 "رامية السهام": "Archers",
 "صراع التيجان": "Crown Clash",
 "صندوق أسطوري": "Legendary Chest",
 "محارب البيكا": "P.E.K.K.A",
 "مفجر الجدران": "Wall Breakers",
 "ملك البرابرة": "Barbarian King",
 "⚙️ الإعدادات": "⚙️ Settings",
 "🎁 صندوق ذهبي": "🎁 Golden box",
 "🎁 صندوق سحري": "🎁 Magic box",
 "📩 طلب بطاقات": "📩 Request Cards",
 "إعادة اللعب": "Play Again",
 "إلغاء البحث": "Cancel Search",
 "التاتش داون": "Touchdown",
 "تأثير مستمر": "Continuing effect",
 "تشغيل الصوت": "Unmute",
 "تعبير: بكاء": "Emote: Cry",
 "تعذّر البحث": "Search Failed",
 "جاهز للفتح!": "Ready to open!",
 "جيش الهياكل": "Skeleton Army",
 "دليل اللعبة": "Game Guide",
 "زمرد الغابة": "Forest Emerald",
 "سجل المعارك": "Battle Log",
 "سقوط الجنود": "Random Troop Drop",
 "صندوق جوائز": "Reward Chest",
 "ضرر القنبلة": "Bomb Damage",
 "طريق الكؤوس": "Trophy Road",
 "ظل الأساطير": "Legendary Shadow",
 "فرسان العرب": "Arab Knights",
 "مباراة ودية": "Friendly Match",
 "معركة عادية": "Normal Battle",
 "من 7 جاهزة!": "From 7 ready!",
 "نقطة إضافية": "Extra point",
 "🤖 ضد الذكاء": "🤖 vs AI",
 "اسم اللاعب": "Player Name",
 "بحث عن خصم": "Find Players",
 "بدون قبيلة": "No Clan",
 "برج الجحيم": "Inferno Tower",
 "تحدي السحب": "Draft Challenge",
 "تعبير: تاج": "Emote: Crown",
 "تعبير: ضحك": "Emote: Laugh",
 "تم استلام:": "Received:",
 "تنبيه ملكي": "Royal Notice",
 "حرس الرماح": "Guards",
 "حفار الأرض": "Miner",
 "قمة الجليد": "Frozen Peak",
 "قيد التقدم": "In Progress",
 "مبنى دفاعي": "Defensive building",
 "مظهر البرج": "Tower Skin",
 "موافق (OK)": "OK",
 "💎 20 جوهرة": "💎 20 Gems",
 "💎 50 جوهرة": "💎 50 Gems",
 "💰 1500 ذهب": "💰 1500 Gold",
 "🛡️ القبيلة": "🛡️ Clan",
 "🤝 تحدي ودي": "🤝 Friendly Battle",
 "· المستوى": "· Level",
 "الإعدادات": "Settings",
 "التشكيلة:": "Collection:",
 "الفالكيري": "Valkyrie",
 "المدة (ث)": "Duration (s)",
 "المكافآت:": "Rewards:",
 "تصيب أقوى": "It hits stronger",
 "ضرر جماعي": "Area damage",
 "غولم صغير": "Mini Golem",
 "كتم الصوت": "Mute",
 "نصف القطر": "Radius",
 "نقطة مهام": "Quest Points",
 "💰 200 ذهب": "💰 200 Gold",
 "💰 400 ذهب": "💰 400 Gold",
 "💰 800 ذهب": "💰 800 Gold",
 "10 جواهر": "10 Gems",
 "1000 ذهب": "1000 gold",
 "20 جوهرة": "20 Gems",
 "· الخصم:": "· Discount:",
 "· سلسلة:": "· series:",
 "الأصدقاء": "Friends",
 "البطاقات": "Cards",
 "التشكيلة": "Deck",
 "التيجان:": "Crowns:",
 "انتصارات": "victories",
 "تاج Pass": "Crown Pass",
 "تدريب حر": "Free Training",
 "حصلت على": "You got a ",
 "🌐 فريقك:": "🌐Your team:",
 "🏪 المتجر": "🏪 Shop",
 "100 ذهب": "100 Gold",
 "150 ذهب": "150 Gold",
 "250 ذهب": "250 Gold",
 "500 ذهب": "500 gold",
 "· ذهب +": "· Gold +",
 "استلام:": "to receive:",
 "الأحداث": "Events",
 "الإعصار": "Tornado",
 "التجميد": "Freeze",
 "التقدم:": "Progress:",
 "التيجان": "Crowns",
 "الجواهر": "Gems",
 "الخصم ·": "discount ·",
 "الساحرة": "Witch",
 "العملاق": "Giant",
 "القبيلة": "Clan",
 "الكؤوس:": "Trophies:",
 "المستوى": "level",
 "المعركة": "Battle",
 "ترقية +": "Upgrade+",
 "ذهب · 👑": "Gold · 👑",
 "فريقك ·": "Your team ·",
 "مفتوح -": "open -",
 "🎁 صندوق": "🎁 Chest",
 "🏆 كأسك:": "🏆 Your Trophies:",
 "💀 خسارة": "💀 Defeat",
 "🤝 تعادل": "🤝 Draw",
 "(قائد)": "(leader)",
 "· فريق": "· a team",
 "· قائد": "· leader",
 "· كؤوس": "· Cups",
 "أسطوري": "Legendary",
 "استلام": "Claim",
 "الأمير": "Prince",
 "التالي": "Next",
 "الجولة": "Round",
 "الخصم:": "opponent:",
 "الذهب:": "Gold:",
 "الرتبة": "Rank",
 "السابق": "Back",
 "الساحة": "The arena",
 "الساحر": "Wizard",
 "الطريق": "Road",
 "الفوز:": "Win:",
 "القائد": "Leader",
 "اللاعب": "Player",
 "المتجر": "Shop",
 "النظام": "System",
 "انسحاب": "Surrender",
 "ترقيات": "Promotions",
 "تعويذة": "Spell",
 "سلسلة:": "series:",
 "فتحة 1": "Slot 1",
 "فتحة 2": "Slot 2",
 "فتحة 3": "Slot 3",
 "فتحة 4": "Slot 4",
 "فريقك:": "Your team:",
 "قريباً": "Soon",
 "معركة!": "Battle!",
 "مكافأة": "reward",
 "🎁 تبرع": "🎁 Donate",
 "🏆 فوز!": "🏆 Victory!",
 "(أنت)": "(You)",
 "+ كأس": "+ A cup",
 "أفراد": "units",
 "أهداف": "Goals",
 "إرسال": "Send",
 "إغلاق": "Close",
 "إكسير": "Elixir",
 "إلغاء": "Cancel",
 "البرق": "Lightning",
 "البطل": "Master",
 "الخصم": "opponent",
 "الصحة": "Hitpoints",
 "الصوت": "Sound",
 "الضرر": "Damage",
 "اليوم": "today",
 "تأكيد": "Confirm",
 "تعادل": "Draw",
 "تنبيه": "Notice",
 "حسناً": "OK",
 "خسارة": "Defeat",
 "ذهب +": "Gold+",
 "صندوق": "fund",
 "فارغة": "Empty",
 "فريقك": "Your team",
 "متوسط": "Medium",
 "مساعد": "Co-helper",
 "مستوى": "Level",
 "يتطلب": "requires",
 "أحمر": "Red",
 "أزرق": "Blue",
 "افتح": "Open",
 "جديد": "New",
 "جوية": "Air",
 "ذهب:": "Gold:",
 "رائع": "amazing",
 "فريق": "a team",
 "فوز!": "Victory!",
 "قائد": "leader",
 "قدرة": "Ability",
 "كؤوس": "Cups",
 "مغلق": "Locked",
 "مقفل": "Locked",
 "من 3": "of 3",
 "نقطة": "a point",
 "ينقص": "decreases",
 "أنت": "You",
 "حفظ": "Save",
 "ذهب": "gold",
 "سهل": "Easy",
 "فوز": "Victory",
 "كأس": "Trophies",
 "نعم": "Yes",
 "تم": "Done",
 "ث": "Th",
 "و": "and",
 "معلومات البطاقة (i)": "Card info (i)",
 "شراء": "Buy",
 "ترقية": "Upgrade",
 "إزالة": "Remove",
 "اختيار": "Pick",
 "أقصى مستوى": "Max Level",
 "أقصى": "Max",
 "مقفلة": "Locked",
 "مقفل (1100 كأس)": "Locked (1100 trophies)",
 "المستوى 1": "Level 1",
 "تصيب أقوى 3 أهداف": "Hits the 3 strongest targets",
 "تأثير مستمر 3.5 ث": "Lasts 3.5s",
 "تأثير مستمر 2.5 ث": "Lasts 2.5s",
 "وحدة": "Unit",
 "🌐 أونلاين": "🌐 Online",
 "متوسط 🔒": "Medium 🔒",
 "أسطوري 🔒": "Legendary 🔒",
 "الإكسير": "Elixir",
 "🧪 معسكر التدريب الحر": "🧪 Free Training Sandbox",
 "🧪": "🧪",
 "يحتاج 1100 🏆": "Needs 1100 🏆",
 "مفتوح": "Open",
 "متاح": "Available",
 "اللاعب (أنت)": "Player (You)",
 "🏆 كأسك: 0": "🏆 Your Trophies: 0",
 "🏆": "🏆",
 "الساحة 1: معسكر التدريب (Training Camp)": "Arena 1: Training Camp",
 "الساحة 2: حفرة العظام (Bone Pit)": "Arena 2: Bone Pit",
 "الساحة 3: وادي السحر (Spell Valley)": "Arena 3: Spell Valley",
 "الساحة 4: ورشة البنّاء (Builder's Workshop)": "Arena 4: Builder's Workshop",
 "الساحة 5: القمة المتجمدة (Frozen Peak)": "Arena 5: Frozen Peak",
 "الساحة 6: الساحة الملكية (Royal Arena)": "Arena 6: Royal Arena",
 "الساحة 7: الساحة الأسطورية (Legendary Arena)": "Arena 7: Legendary Arena",
 "دوري الأساطير (Leagues)": "Legendary League (Leagues)",
 "البطاقات المفتوحة (Unlocks) 🔒": "Unlocked Cards 🔒",
 "مكافآت الموسم": "Season Rewards",
 "مكافأة الصعود": "Promotion Reward",
 "استلام المكافأة": "Claim Reward",
 "تم الاستلام": "Claimed",
 "المهام اليومية والتحديات": "Daily Quests & Challenges",
 "نقاط المهام اليومية": "Daily Quest Points",
 "نقاط المهام": "Quest Points",
 "تجديد المهام اليومية": "Reroll Daily Quests",
 "خسارة!": "Defeat!",
 "تعادل!": "Draw!",
 "اللغة": "Language",
 "اللغة / Language": "Language",
 "لا": "No",
 "الأونلاين غير متاح. شغّل الخادم أولاً: npm install node server.js ثم افتح اللعبة من نفس الخادم": "Online is unavailable. Start the server first: npm install, node server.js, then open the game from that server.",
 "صندوق ذهبي": "Golden Chest",
 "صندوق سحري": "Magical Chest",
 "👑 3 ترقيات أبطال": "👑 3 Champion Upgrades",
 "👑 5 ترقيات أبطال": "👑 5 Champion Upgrades",
 "💰 1000 ذهب": "💰 1000 Gold",
 "المستوى 1: 💰 200 ذهب": "Level 1: 💰 200 Gold",
 "المستوى 2: 🎁 صندوق": "Level 2: 🎁 Chest",
 "المستوى 3: 💰 400 ذهب": "Level 3: 💰 400 Gold",
 "المستوى 4: 💎 20 جوهرة": "Level 4: 💎 20 Gems",
 "المستوى 5: 🎁 صندوق ذهبي": "Level 5: 🎁 Golden Chest",
 "المستوى 6: 💰 800 ذهب": "Level 6: 💰 800 Gold",
 "المستوى 7: 💎 50 جوهرة": "Level 7: 💎 50 Gems",
 "المستوى 8: 🎁 صندوق سحري": "Level 8: 🎁 Magical Chest",
 "المستوى 9: 💰 1500 ذهب": "Level 9: 💰 1500 Gold",
 "المستوى 10: 👑 مكافأة ملكية": "Level 10: 👑 Royal Reward",
 "جاهز": "Ready",
 "فريقك: أزرق": "Your team: Blue",
 "⚙️": "⚙️",
 "صراع التيجان | Crown Clash · الإصدار 1.0.50": "Crown Clash · Version 1.0.50",
 "الإصدار 1.0": "Version 1.0.50",
 "🎉 انتصار ملكي!": "🎉 Royal Victory!",
 "💔 هزيمة!": "💔 Defeat!",
 "🤝 تعادل!": "🤝 Draw!",
 "افتح قائمة التعابير": "Open emote menu",
 "تعبير: حماس": "Emote: Fire",
 "تعبير: غضب": "Emote: Fire",
 "انتصار ملكي!": "Royal Victory!",
 "هزيمة!": "Defeat!",
 "الحد الأقصى": "Max",
 "سلسلة": "Win streak",
 "خطوات ذهبية": "Golden steps",
 "تم الوصول": "Reached",
 "تحتاج 4 بطاقات على الأقل للعب أونلاين.": "You need at least 4 cards to play online.",
 "تحتاج 4 بطاقات على الأقل للعب أونلاين": "You need at least 4 cards to play online",
 "سيُكمل الناقص ببوتات خلال": "bots fill empty slots in",
 "🌐 لعب أونلاين (2 ضد 2)": "🌐 Play Online (2v2)",
 "تحتاج 4 بطاقات فقط. ادخل الطابور للعب مع لاعبين حقيقيين عبر Socket.io — وإذا لم يكتمل العدد يُكمل الناقص ببوتات تلقائياً.": "You only need 4 cards. Join the queue to play with real players via Socket.io — if the lobby is not full, bots fill the empty slots automatically.",
 "بحث عن لاعبين": "Find Players",
 "الضرر على الأبراج": "Tower Damage",
 "ضرر السقوط": "Death Damage"
};
  const RULES = [["^التشكيلة: (\\d+)/8$", "Deck: $1/8"], ["^المكافآت: (\\d+)/10$", "Rewards: $1/10"], ["^المستوى (\\d+): (.*)$", "Level $1: $2"], ["^المستوى (\\d+)$", "Level $1"], ["^مستوى (\\d+)$", "Level $1"], ["^أفضل كؤوس الموسم: (\\d+) 🏆 · الخطوات الذهبية: (\\d+) ✨$", "Best season trophies: $1 🏆 · Golden steps: $2 ✨"], ["^أفضل كؤوس الموسم: (\\d+)$", "Best season trophies: $1"], ["^أفضل كؤوس الموسم: (\\d+)(.*)$", "Best season trophies: $1$2"], ["^الخطوات الذهبية: (\\d+)$", "Golden steps: $1"], ["^خطوات ذهبية: (\\d+)$", "Golden steps: $1"], ["^خطوات ذهبية: (\\d+) · سلسلة: (\\d+)$", "Golden steps: $1 · Win streak: $2"], ["^خطوات ذهبية: (\\d+) · سلسلة انتصارات: (\\d+)$", "Golden steps: $1 · Win streak: $2"], ["^الفوز: (\\d+)/5$", "Wins: $1/5"], ["^التقدم: (\\d+)/5 انتصارات$", "Progress: $1/5 wins"], ["^الفوز: (\\d+)/5 انتصارات$", "Wins: $1/5"], ["^اليوم (\\d+)$", "Day $1"], ["^استلام اليوم (\\d+)$", "Claim Day $1"], ["^الرتبة (\\d+): (.*)$", "Rank $1: $2"], ["^الرتبة (\\d+)$", "Rank $1"], ["^ينقص (\\d+) بطاقات لإكمال التشكيلة \\(٨ بطاقات\\)$", "$1 cards missing to complete the deck (8 cards)"], ["^(وحدة|تعويذة) · المستوى (\\d+) \\(أقصى مستوى\\)$", "$1 · Level $2 (Max Level)"], ["^(وحدة|تعويذة) · المستوى (\\d+)$", "$1 · Level $2"], ["^ترقية · (\\d+) ذهب$", "Upgrade · $1 Gold"], ["^ترقية 💰(\\d+)$", "Upgrade 💰$1"], ["^([\\d,]+) ذهب$", "$1 Gold"], ["^([\\d,]+) (?:جوهرة|جواهر)$", "$1 Gems"], ["^([\\d,]+) بطاقات? ترقية$", "$1 Upgrade Cards"], ["^\\+?(\\d+) تاج Pass$", "+$1 Pass Crowns"], ["^💰 (\\d+) ذهب · 👑 (\\d+) ترقيات أبطال · 🎁 (\\d+) صندوق$", "💰 $1 Gold · 👑 $2 Champion Upgrades · 🎁 $3 Chests"], ["^(\\d+)\\+ كأس 🔒$", "$1+ Trophies 🔒"], ["^(\\d+) كأس 🔒$", "$1 Trophies 🔒"], ["^([\\d,]+) كأس$", "$1 Trophies"], ["^⭐ \\+(\\d+) نقطة(?: مهام)?$", "⭐ +$1 Quest Points"], ["^(\\d+)\\s*/\\s*100 نقطة مهام$", "$1 / 100 Quest Points"], ["^(\\d+) / (\\d+) نقطة مهام$", "$1 / $2 Quest Points"], ["^يتطلب (\\d+) نقطة إضافية$", "Needs $1 more points"], ["^طريق الكؤوس - الساحة (\\d+): (.*)$", "Trophy Road - Arena $1: $2"], ["^الساحة (\\d+): (.*)$", "Arena $1: $2"], ["^الجولة (\\d+) من 4: اختر بطاقة لنفسك$", "Round $1 of 4: Pick a card for yourself"], ["^التيجان (\\d+-\\d+) · كؤوس ([+-]?\\d+) · ذهب \\+?(-?\\d+) · (.+)$", "Crowns $1 · Trophies $2 · Gold +$3 · $4"], ["^التيجان (\\d+-\\d+) · ذهب \\+?(-?\\d+) · (.+)$", "Crowns $1 · Gold +$2 · $3"], ["^(.+): \\+(\\d+) مستوى$", "$1: +$2 Level"], ["^الوقت الإضافي (\\d+)s$", "Overtime $1s"], ["^(.+) · (سهل|متوسط|أسطوري): المعركة بدأت!$", "$1 · $2: Battle Start!"], ["^معسكر التدريب الحر · (.*)$", "Free Training · $1"], ["^سلسلة دخول متواصلة: (\\d+) يوم — مكافأة اليوم (\\d+) من 7 جاهزة!$", "Login streak: $1 days — Day $2 of 7 reward is ready!"], ["^فريقك: (\\S+)$", "Your team: $1"], ["^فتحة (\\d+)$", "Slot $1"], ["^(\\d+) يوم$", "$1 days"], ["^(\\d+) / (\\d+) نقطة$", "$1 / $2 pts"], ["^([+-]?\\d+) كأس$", "$1 Trophies"], ["^المستوى (\\d+) · ", "Level $1 · "], ["^مستوى (\\d+) · ", "Level $1 · "]];
  const PHRASES = [["تستهدف المباني والأبراج فقط", "targets buildings only"], ["وحدة قتال قريبة المدى", "melee unit"], ["تسحق الوحدات الأرضية", "crushes ground troops"], ["ضد الذكاء الاصطناعي", "vs AI"], ["وحدة بعيدة المدى", "ranged unit"], ["الذكاء الاصطناعي", "AI"], ["بطل بقدرة خارقة", "Champion"], ["تقفز فوق النهر", "jumps the river"], ["تجمّد الأهداف", "freezes enemies"], ["المعركة تبدأ!", "Battle Start!"], ["المعركة بدأت!", "Battle started!"], ["الوقت الإضافي", "Overtime"], ["تدفع الأعداء", "knocks enemies back"], ["تأثير مستمر", "lasts"], ["نقاط المهام", "Quest Points"], ["الحد الأقصى", "Max"], ["مبنى دفاعي", "defensive building"], ["ضرر جماعي", "area damage"], ["تصيب أقوى", "hits the strongest"], ["نقطة مهام", "Quest Points"], ["ضد الذكاء", "vs AI"], ["تم الوصول", "Reached"], ["البطاقات", "Cards"], ["المكافآت", "Rewards"], ["المكافأة", "reward"], ["المفتوحة", "Unlocked"], ["الجواهر", "Gems"], ["التيجان", "Crowns"], ["المستوى", "Level"], ["البطاقة", "Card"], ["المعركة", "Battle"], ["أونلاين", "Online"], ["الصندوق", "Chest"], ["الساحات", "arenas"], ["المتحدي", "Challenger"], ["الأبطال", "Champions"], ["المتبقي", "remaining"], ["المملكة", "kingdom"], ["تستدعي", "spawns"], ["تعويذة", "Spell"], ["الكؤوس", "Trophies"], ["بطاقات", "cards"], ["استلام", "Claim"], ["التالي", "Next"], ["السابق", "Back"], ["أسطوري", "Legendary"], ["مكافأة", "reward"], ["مكافآت", "rewards"], ["الموسم", "season"], ["المهام", "Quests"], ["الساحة", "Arena"], ["الرتبة", "Rank"], ["ترقيات", "Upgrades"], ["الجولة", "Round"], ["القائد", "Leader"], ["اللاعب", "Player"], ["مفتوحة", "unlocked"], ["أهداف", "targets"], ["أفراد", "units"], ["غوبلن", "Goblins"], ["الذهب", "Gold"], ["جواهر", "Gems"], ["جوهرة", "Gems"], ["تيجان", "crowns"], ["مستوى", "Level"], ["بطاقة", "card"], ["معركة", "battle"], ["خسارة", "Defeat"], ["تعادل", "Draw"], ["اليوم", "Day"], ["الخصم", "Opponent"], ["فريقك", "Your team"], ["مفتوح", "Open"], ["فارغة", "Empty"], ["مقفلة", "Locked"], ["إلغاء", "Cancel"], ["إغلاق", "Close"], ["متوسط", "Medium"], ["صندوق", "Chest"], ["ساحات", "arenas"], ["الرتب", "ranks"], ["أبطال", "Champions"], ["ترقية", "Upgrade"], ["الوقت", "Time"], ["نقطة", "points"], ["كؤوس", "Trophies"], ["أزرق", "Blue"], ["أحمر", "Red"], ["جاهز", "Ready"], ["مغلق", "Locked"], ["مقفل", "Locked"], ["نقاط", "points"], ["أفضل", "Best"], ["مهام", "quests"], ["ساحة", "arena"], ["اختر", "Pick"], ["اضغط", "Tap"], ["لاعب", "player"], ["ذهب", "Gold"], ["تاج", "crown"], ["فوز", "Victory"], ["يوم", "days"], ["حفظ", "Save"], ["نعم", "Yes"], ["سهل", "Easy"], ["كأس", "Trophies"], ["بطل", "Champion"], ["أنت", "You"], ["لا", "No"]];
  const ATTRS = ['title','placeholder','data-tip','aria-label','alt'];
  const AR_RE = /[\u0600-\u06FF]/;
  const RULE_OBJS = RULES.map(function(r){ return [new RegExp(r[0]), r[1]]; });
  function norm(s){ return String(s).replace(/\s+/g, ' ').trim(); }
  function phraseFallback(str){
    var out = str;
    for(var i=0;i<PHRASES.length;i++){ var a=PHRASES[i][0]; if(out.indexOf(a)>=0) out=out.split(a).join(PHRASES[i][1]); }
    return out;
  }
  function fixLeftover(out){
    if(!AR_RE.test(out)) return out;
    var parts = out.split(/(\s*[·:،,]\s*)/);
    for(var i=0;i<parts.length;i+=2){
      var seg = parts[i];
      if(!seg || !AR_RE.test(seg)) continue;
      var k = norm(seg);
      if(Object.prototype.hasOwnProperty.call(DICT, k)){ parts[i] = DICT[k]; continue; }
      var fb = phraseFallback(seg);
      if(fb !== seg) parts[i] = fb;
    }
    return parts.join('');
  }
  function i18nT(input){
    if(input == null) return input;
    var raw = String(input);
    if(!AR_RE.test(raw)) return raw;
    var key = norm(raw);
    for(var i=0;i<RULE_OBJS.length;i++){
      var re = RULE_OBJS[i][0];
      if(re.test(key)){
        var out = key.replace(re, RULE_OBJS[i][1]);
        return fixLeftover(out);
      }
    }
    if(Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    var fb = phraseFallback(key);
    return fb !== key ? fb : raw;
  }
  var textOrig = new WeakMap();
  var attrOrig = new WeakMap();
  var LANG = 'ar';
  var obs = null;
  function trNode(node){
    if(!node || node.nodeType !== 3) return;
    var raw = node.nodeValue;
    if(!raw || !AR_RE.test(raw)) return;
    var orig = textOrig.get(node);
    if(orig === undefined){ orig = raw; textOrig.set(node, orig); }
    var en = i18nT(orig);
    if(en !== raw) node.nodeValue = en;
  }
  function trAttrs(el, fresh){
    if(!el || el.nodeType !== 1) return;
    var map = attrOrig.get(el); if(!map){ map = {}; attrOrig.set(el, map); }
    for(var i=0;i<ATTRS.length;i++){
      var a = ATTRS[i];
      var v = el.getAttribute && el.getAttribute(a);
      if(v && AR_RE.test(v)){
        if(fresh || !(a in map)) map[a] = v;
        var en = i18nT(map[a]);
        if(en !== v) el.setAttribute(a, en);
      }
    }
  }
  function walk(root){
    if(!root) return;
    if(root.nodeType === 3){ trNode(root); return; }
    if(root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if(root.nodeType === 1){
      if(['SCRIPT','STYLE','NOSCRIPT'].indexOf(root.tagName) >= 0) return;
      trAttrs(root, false);
    }
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while((n = tw.nextNode())){
      if(n.nodeType === 3){
        var p = n.parentElement;
        if(p && ['SCRIPT','STYLE','NOSCRIPT'].indexOf(p.tagName) >= 0) continue;
        trNode(n);
      } else trAttrs(n, false);
    }
  }
  function restore(root){
    function fix(n){
      if(!n) return;
      if(n.nodeType === 3){ var o = textOrig.get(n); if(o !== undefined && n.nodeValue !== o) n.nodeValue = o; }
      else if(n.nodeType === 1){ var map = attrOrig.get(n); if(map){ for(var a in map){ if(n.getAttribute(a) !== map[a]) n.setAttribute(a, map[a]); } } }
    }
    if(!root) root = document.body;
    fix(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n; while((n = tw.nextNode())) fix(n);
  }
  function observe(){
    if(obs){ obs.disconnect(); obs = null; }
    if(LANG !== 'en' || typeof MutationObserver === 'undefined') return;
    obs = new MutationObserver(function(muts){
      if(LANG !== 'en') return;
      for(var i=0;i<muts.length;i++){
        var m = muts[i];
        if(m.type === 'childList'){
          for(var j=0;j<m.addedNodes.length;j++){ var n=m.addedNodes[j]; if(n.nodeType === 3){ textOrig.delete(n); trNode(n); } else if(n.nodeType === 1) walk(n); }
        } else if(m.type === 'characterData'){
          var v = m.target.nodeValue;
          if(v && AR_RE.test(v)){ textOrig.delete(m.target); trNode(m.target); }
        } else if(m.type === 'attributes'){
          var el = m.target, a = m.attributeName, val = el.getAttribute && el.getAttribute(a);
          if(val && AR_RE.test(val)){
            var map = attrOrig.get(el); if(!map){ map = {}; attrOrig.set(el, map); }
            map[a] = val;
            var en = i18nT(val);
            if(en !== val) el.setAttribute(a, en);
          }
        }
      }
    });
    obs.observe(document.body, { childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:ATTRS });
  }
  function currentLang(){ return (typeof SAVE !== 'undefined' && SAVE && SAVE.lang === 'en') ? 'en' : 'ar'; }
  function applyLanguage(lang, persist){
    lang = (lang === 'en') ? 'en' : 'ar';
    if(typeof SAVE !== 'undefined' && SAVE){
      SAVE.lang = lang;
      if(persist !== false){ SAVE.langChosen = true; if(typeof saveGame === 'function'){ try{ saveGame(); }catch(e){} } }
    }
    LANG = lang;
    var html = document.documentElement;
    html.setAttribute('lang', lang === 'en' ? 'en' : 'ar');
    html.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
    try{ document.title = lang === 'en' ? 'Crown Clash — Card Battle Game' : 'صراع التيجان | Crown Clash'; }catch(e){}
    if(obs){ obs.disconnect(); obs = null; }
    if(lang === 'en'){ walk(document.body); observe(); }
    else { restore(document.body); }
    var lb = document.getElementById('langBtn');
    if(lb){ lb.textContent = lang === 'en' ? 'ع' : 'EN'; lb.title = lang === 'en' ? 'Switch to Arabic' : 'Switch to English'; }
    var slb = document.getElementById('setLangBtn');
    if(slb){ slb.textContent = lang === 'en' ? 'العربية' : 'English'; }
  }
  function toggleLanguage(){
    applyLanguage(currentLang() === 'en' ? 'ar' : 'en');
  }
  window.I18N = { t:i18nT, apply:applyLanguage, toggle:toggleLanguage, current:currentLang, dict:DICT };
  window.applyLanguage = applyLanguage;
  window.toggleLanguage = toggleLanguage;
  window.i18nT = i18nT;
})();
