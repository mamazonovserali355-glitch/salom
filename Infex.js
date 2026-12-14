const vocabSets = [
    {
        name: "Set 1",
        words: [
            { en: "Erratic", uz: "Beqaror, tartibsiz, oldindan aytib bo'lmaydigan" },
            { en: "Secluded", uz: "Olis, tanho, yashirin" },
            { en: "Fluctuate", uz: "O'zgarib turmoq, ko'tarilib-pasaymoq" },
            { en: "Exalt", uz: "Ulug'lamoq, madh etmoq" },
            { en: "Admonish", uz: "Ogohlantirmoq, tanbeh bermoq" },
            { en: "Abrupt", uz: "To'satdan, kutilmagan" },
            { en: "Content", uz: "Qoniqqan, mamnun" },
            { en: "Eccentric", uz: "G'alati, noodatiy" },
            { en: "Mired", uz: "Botib qolgan, qiyin vaziyatga tushib qolgan" },
            { en: "Colloquial", uz: "Og'zaki, kundalik so'zlashuvga oid" },
            { en: "Reconcile", uz: "Yarashmoq, kelishtirmoq" },
            { en: "Alienate", uz: "Begonalashtirmoq, uzoqlashtirmoq" },
            { en: "Distinguish", uz: "Farqlamoq, ajratmoq" },
            { en: "Adequate", uz: "Yetarli, qoniqarli" },
            { en: "Contend", uz: "Kurashmoq; ta'kidlamoq, da'vo qilmoq" },
            { en: "Skeptical", uz: "Shubha bilan qaraydigan" },
            { en: "Enfranchise", uz: "Saylash huquqini bermoq" },
            { en: "Sophisticated", uz: "Murakkab; bilimli, tajribali" },
            { en: "Radical", uz: "Keskin, tubdan o'zgartiruvchi" },
            { en: "Formulate", uz: "Shakllantirmoq, ishlab chiqmoq" },
            { en: "Attest", uz: "Tasdiqlamoq, guvohlik bermoq" },
            { en: "Vexing", uz: "Asabga tegadigan, bezovta qiluvchi" },
            { en: "Unassuming", uz: "Kamtar, oddiy" },
            { en: "Coerce", uz: "Majburlamoq, zo'rlab undamoq" },
            { en: "Adept", uz: "Mohir, usta, mahoratli" }
        ]
    },
    {
        name: "Set 2",
        words: [
            { en: "Eloquent", uz: "Ravon va ta'sirchan gapiradigan" },
            { en: "Austere", uz: "Sodda, bezaksiz, dabdabasiz" },
            { en: "Dread", uz: "Qo'rqmoq, qattiq xavotirlanmoq" },
            { en: "Inevitable", uz: "Muqarrar, oldini olib bo'lmaydigan" },
            { en: "Stress (verb)", uz: "Ta'kidlamoq, alohida urg'u bermoq" },
            { en: "Spawn", uz: "Yaratmoq, yuzaga keltirmoq" },
            { en: "Renounce", uz: "Voz kechmoq, rad etmoq" },
            { en: "Unprecedented", uz: "Misli ko'rilmagan, ilgari bo'lmagan" },
            { en: "Broach", uz: "Muhokama uchun mavzu ko'tarmoq" },
            { en: "Proxy", uz: "Vakil, o'rinbosar" },
            { en: "Detrimental", uz: "Zararli, salbiy ta'sir ko'rsatuvchi" },
            { en: "Secular", uz: "Dunyoviy, diniy bo'lmagan" },
            { en: "Innovative", uz: "Innovatsion, yangicha, ijodiy" },
            { en: "Tangible", uz: "Aniq, moddiy, ushlab ko'rish mumkin bo'lgan" },
            { en: "Disseminate", uz: "Tarqatmoq, keng yoymoq" },
            { en: "Delegate", uz: "Vazifani boshqaga topshirmoq" },
            { en: "Apparent", uz: "Ravshan, yaqqol, ayon" },
            { en: "Postulate", uz: "Faraz qilmoq, ilgari surmoq" },
            { en: "Speculate", uz: "Taxmin qilmoq, mulohaza yuritmoq" },
            { en: "Bazaar", uz: "Bozor" },
            { en: "Sporadic", uz: "Vaqti-vaqti bilan sodir bo'ladigan, tartibsiz" },
            { en: "Suffrage", uz: "Saylov huquqi" },
            { en: "Incredulous", uz: "Ishonmaydigan, hayratda qolgan" },
            { en: "Idealistic", uz: "Idealistik, mukammallikka intiluvchi" },
            { en: "Conflate", uz: "Ikki narsani bir-biriga qo'shib yubormoq" }
        ]
    },
    {
        name: "Set 3",
        words: [
            { en: "Paucity", uz: "Tanqislik, yetishmovchilik" },
            { en: "Ephemeral", uz: "O'tkinchi, qisqa muddatli" },
            { en: "Prompt", uz: "Undamoq, sabab bo'lmoq" },
            { en: "Reverence", uz: "Chuqur hurmat, ehtirom" },
            { en: "Disparity", uz: "Katta farq, tafovut" },
            { en: "Dispassionate", uz: "Xolis, hissiyotlarga berilmaydigan" },
            { en: "Phenomenon", uz: "Hodisa, voqea" },
            { en: "Boast", uz: "Maqtanmoq, kerilmoq" },
            { en: "Irksome", uz: "Zerikarli, asabga tegadigan" },
            { en: "Allude", uz: "Bilvosita ishora qilmoq" },
            { en: "Omnipotence", uz: "Cheksiz qudrat, hamma narsaga qodirlik" },
            { en: "Provoke", uz: "G'azablantirmoq, qo'zg'atmoq" },
            { en: "Indulge", uz: "O'ziga zavq yoki rohat bag'ishlamoq" },
            { en: "Entrenched", uz: "Mustahkam o'rnashgan, chuqur ildiz otgan" },
            { en: "Inherent", uz: "Tug'ma, ajralmas, o'ziga xos" },
            { en: "Vernacular", uz: "Mahalliy sheva, kundalik til" },
            { en: "Inquisition", uz: "So'roq, qattiq surishtiruv" },
            { en: "Anecdote", uz: "Qisqa qiziqarli hikoya" },
            { en: "Malign", uz: "Yovuz, zararli" },
            { en: "Anomaly", uz: "G'ayritabiiy holat, noodatiy hodisa" },
            { en: "Inhibit", uz: "To'sqinlik qilmoq, cheklamoq" },
            { en: "Mutable", uz: "O'zgaruvchan" },
            { en: "Petty", uz: "Mayda-chuyda, arzimas" },
            { en: "Avid", uz: "Ishqiboz, juda qiziquvchan" },
            { en: "Invoke", uz: "Murojaat qilmoq, tilga olmoq" }
        ]
    },
    {
        name: "Set 4",
        words: [
            { en: "Imprudent", uz: "Aqlsiz, ehtiyotsiz" },
            { en: "Tenacity", uz: "Qat'iyat, sabot" },
            { en: "Venerable", uz: "Hurmatga sazovor, e'zozli" },
            { en: "Authoritarian", uz: "Avtoritar, qattiqqo'l" },
            { en: "Quarrel", uz: "Janjal, tortishuv" },
            { en: "Yield", uz: "Taslim bo'lmoq; hosil bermoq" },
            { en: "Ambivalent", uz: "Ikki xil hisga ega, ikkilanayotgan" },
            { en: "Endeavor", uz: "Harakat qilmoq, intilmoq" },
            { en: "Insurrection", uz: "Qo'zg'olon, isyon" },
            { en: "Contemplate", uz: "Chuqur o'ylamoq, mulohaza yuritmoq" },
            { en: "Compel", uz: "Majburlamoq" },
            { en: "Feasible", uz: "Amalga oshirish mumkin bo'lgan" },
            { en: "Conjecture", uz: "Taxmin, isbotsiz faraz" },
            { en: "Arbitrary", uz: "O'zboshimchalik bilan, asossiz" },
            { en: "Reinforce", uz: "Mustahkamlamoq, kuchaytirmoq" },
            { en: "Temper (verb)", uz: "Yumshatmoq, muvozanatlashtirmoq" },
            { en: "Decree", uz: "Farmon, rasmiy buyruq" },
            { en: "Brevity", uz: "Qisqalik, lo'ndalik" },
            { en: "Equivocal", uz: "Ikki xil talqin qilinadigan, noaniq" },
            { en: "Stronghold", uz: "Qal'a, mustahkam qo'rg'on" },
            { en: "Conceive", uz: "Fikr yoki reja o'ylab topmoq" },
            { en: "Vanity", uz: "Manmanlik, o'ziga ortiqcha bino qo'yish" },
            { en: "Sluggish", uz: "Sust, sekin harakatlanadigan" },
            { en: "Intuition", uz: "Sezgi, ichki his" },
            { en: "Inexorable", uz: "To'xtatib yoki oldini olib bo'lmaydigan" }
        ]
    },
    {
        name: "Set 5",
        words: [
            { en: "Engender", uz: "Keltirib chiqarmoq; yuzaga keltirmoq" },
            { en: "Temperament", uz: "Fe'l-atvor; mijoz" },
            { en: "Upheaval", uz: "Keskin o'zgarish; to'ntarish" },
            { en: "Embrace", uz: "Qabul qilmoq; quchoqlamoq" },
            { en: "Substantiate", uz: "Isbotlamoq; dalillar bilan tasdiqlamoq" },
            { en: "Superficial", uz: "Yuzaki; sayoz" },
            { en: "Sovereignty", uz: "Suverenitet; oliy hokimiyat" },
            { en: "Lavish", uz: "Hashamatli; dabdabali" },
            { en: "Crux", uz: "Mohiyat; asosiy nuqta" },
            { en: "Indifference", uz: "Befarqlik; loqaydlik" },
            { en: "Tact", uz: "Nazokat; muomala mahorati" },
            { en: "Abundant", uz: "Mo'l-ko'l; serob" },
            { en: "Viable", uz: "Amalga oshirish mumkin bo'lgan; maqbul" },
            { en: "Scorn", uz: "Nafrat; mensimaslik" },
            { en: "Transgress", uz: "Qoidani buzmoq; itoatsizlik qilmoq" },
            { en: "Analogy", uz: "O'xshatish; qiyos" },
            { en: "Objection", uz: "E'tiroz; qarshilik" },
            { en: "Construe", uz: "Talqin qilmoq; deb tushunmoq" },
            { en: "Procure", uz: "Qo'lga kiritmoq; topib olmoq" },
            { en: "Evoke", uz: "Yodga solmoq; uyg'otmoq" },
            { en: "Depiction", uz: "Tasvir; ifoda" },
            { en: "Burden", uz: "Yuk; og'ir mas'uliyat" },
            { en: "Recollection", uz: "Xotira; eslash" },
            { en: "Tumult", uz: "G'alayon; tartibsizlik" },
            { en: "Concede", uz: "Tan olmoq; yon bermoq" }
        ]
    },
    {
        name: "Set 6",
        words: [
            { en: "Demeanor", uz: "O'zini tutish; tashqi ko'rinish" },
            { en: "Emigration", uz: "Emigratsiya; mamlakatdan ko'chib ketish" },
            { en: "Irate", uz: "Jahli chiqqan; g'azablangan" },
            { en: "Tentative", uz: "Taxminiy; hali aniq bo'lmagan" },
            { en: "Merely", uz: "Faqat; xolos" },
            { en: "Deceive", uz: "Aldamoq; chalg'itmoq" },
            { en: "Trifling", uz: "Arzimagan; ahamiyatsiz" },
            { en: "Labyrinthine", uz: "Juda murakkab; chigal" },
            { en: "Decrepit", uz: "Eskirib, xarob bo'lgan; nimjon" },
            { en: "Corroborate", uz: "Tasdiqlamoq; dalil bilan mustahkamlamoq" },
            { en: "Obstinacy", uz: "Qaysarlik; o'jarlik" },
            { en: "Confinement", uz: "Qamoq; erkinlikdan mahrum etish" },
            { en: "Monotony", uz: "Bir xillik; zerikarlilik" },
            { en: "Degrade", uz: "Kamsitmoq; obro'sini tushirmoq" },
            { en: "Dilemma", uz: "Qiyin tanlov; mushkul vaziyat" },
            { en: "Conventional", uz: "An'anaviy; odatiy" },
            { en: "Proliferate", uz: "Tez ko'paymoq; keng tarqalmoq" },
            { en: "Aesthetic", uz: "Estetik; go'zallikka oid" },
            { en: "Prominent", uz: "Mashhur; ko'zga ko'ringan" },
            { en: "Unwieldy", uz: "Noqulay; boshqarish yoki ko'tarish qiyin" },
            { en: "Unilaterally", uz: "Bir tomonlama; boshqalarning roziligisiz" },
            { en: "Stimulate", uz: "Rag'batlantirmoq; qo'zg'atmoq" },
            { en: "Abate", uz: "Pasaymoq; susaymoq" },
            { en: "Diligent", uz: "Tirishqoq; mehnatsevar" },
            { en: "Relegate", uz: "Quyi darajaga tushirmoq; lavozimini pasaytirmoq" }
        ]
    },
    {
        name: "Set 7",
        words: [
            { en: "Demur", uz: "E'tiroz bildirmoq; ikkilanmoq" },
            { en: "Novel", uz: "Yangi; noodatiy" },
            { en: "Abstract", uz: "Mavhum; abstrakt" },
            { en: "Vestigial", uz: "Qoldiq holidagi; rivojlanmay qolgan" },
            { en: "Preoccupied with", uz: "Biror narsaga qattiq berilgan; band" },
            { en: "Optimistic", uz: "Umidvor; nekbin" },
            { en: "Remembrance", uz: "Xotirlash; xotira" },
            { en: "Retain", uz: "Saqlab qolmoq" },
            { en: "Susceptible", uz: "Ta'sirchan; oson zarar ko'radigan" },
            { en: "Strenuous", uz: "Mashaqqatli; kuch talab qiladigan" },
            { en: "Enchantment", uz: "Maftunkorlik; sehr" },
            { en: "Subservient", uz: "Tobe; mute'" },
            { en: "Empirical", uz: "Tajriba va kuzatuvga asoslangan" },
            { en: "Hostile", uz: "Dushmanona; do'stona bo'lmagan" },
            { en: "Promulgate", uz: "E'lon qilmoq; keng tarqatmoq" },
            { en: "Enact", uz: "Qonun qabul qilmoq; amalga kiritmoq" },
            { en: "Abject", uz: "Ayanchli; tuban" },
            { en: "Expend", uz: "Sarflamoq; ishlatmoq" },
            { en: "Yielding", uz: "Yon beruvchi; bo'ysunuvchan" },
            { en: "Ignominious", uz: "Sharmandali; uyatli" },
            { en: "Naive", uz: "Sodda; tajribasiz" },
            { en: "Acquisition", uz: "Sotib olish; qo'lga kiritish" },
            { en: "Affluent", uz: "Badavlat; boy" },
            { en: "Consolidate", uz: "Mustahkamlamoq; birlashtirmoq" },
            { en: "Pious", uz: "Dindor; taqvodor" }
        ]
    },
    {
        name: "Set 8",
        words: [
            { en: "Aggregate", uz: "Jami; yig'indi; to'plamoq" },
            { en: "Scatterbrained", uz: "Parishonxotir; diqqati tarqoq" },
            { en: "Yearn", uz: "Qattiq istamoq; sog'inmoq" },
            { en: "Consummate (adj.)", uz: "Mukammal; mohir" },
            { en: "Endorse", uz: "Ma'qullamoq; qo'llab-quvvatlamoq" },
            { en: "Ascertain", uz: "Aniqlamoq; ishonch hosil qilmoq" },
            { en: "Onerous", uz: "Og'ir; mashaqqatli" },
            { en: "Objective (adj.)", uz: "Xolis; betaraf" },
            { en: "Aspire", uz: "Intilmoq; orzu qilmoq" },
            { en: "Obsolete", uz: "Eskirgan; foydalanishdan chiqqan" },
            { en: "Inflammatory", uz: "Janjal qo'zg'atuvchi; keskinlashtiruvchi" },
            { en: "Sentiment", uz: "His-tuyg'u; fikr" },
            { en: "Candor", uz: "Samimiylik; ochiqko'ngillik" },
            { en: "Materialistic", uz: "Moddiy manfaatparast" },
            { en: "Prejudice", uz: "Xurofot; oldindan shakllangan salbiy fikr" },
            { en: "Distinct", uz: "Aniq farqlanuvchi; o'ziga xos" },
            { en: "Deference", uz: "Hurmat; ehtirom" },
            { en: "Extensive", uz: "Keng ko'lamli; katta" },
            { en: "Impose", uz: "Majburlamoq; yuklamoq" },
            { en: "Articulate", uz: "Ravon ifoda etmoq; aniq gapirmoq" },
            { en: "Pristine", uz: "Beg'ubor; asl holicha toza" },
            { en: "Veranda", uz: "Ayvon; veranda" },
            { en: "Atypical", uz: "G'ayrioddiy; odatiy bo'lmagan" },
            { en: "Subjugate", uz: "Bo'ysundirmoq; zabt etmoq" },
            { en: "Ubiquitous", uz: "Hamma joyda uchraydigan; keng tarqalgan" }
        ]
    },
    {
        name: "Set 9",
        words: [
            { en: "Altercation", uz: "Janjal; tortishuv" },
            { en: "Robust", uz: "Baquvvat; mustahkam" },
            { en: "Subvert", uz: "Barbod qilmoq; ag'darmoq" },
            { en: "Melodramatic", uz: "Haddan tashqari hissiyotli; melodramatik" },
            { en: "Glut", uz: "Ortiqcha mo'l-ko'llik; to'lib ketish" },
            { en: "Antipathy", uz: "Kuchli yoqtirmaslik; nafrat" },
            { en: "Perilous", uz: "Xavfli; xatarli" },
            { en: "Conception", uz: "Tushuncha; tasavvur" },
            { en: "Repose", uz: "Dam olish; osoyishtalik" },
            { en: "Impede", uz: "To'sqinlik qilmoq; sekinlashtirmoq" },
            { en: "Contradiction", uz: "Ziddiyat; qarama-qarshilik" },
            { en: "Judgmental", uz: "Boshqalarni tez hukm qiladigan; tanqidchi" },
            { en: "Dismal", uz: "G'amgin; umidsiz" },
            { en: "Ambiguous", uz: "Noaniq; ikki xil talqin qilinadigan" },
            { en: "Wayward", uz: "O'zboshimcha; itoatsiz" },
            { en: "Implication", uz: "Ma'no; nazarda tutilgan xulosa" },
            { en: "Deploy", uz: "Joylashtirmoq; safarbar qilmoq" },
            { en: "Credibility", uz: "Ishonchlilik; ishonchga sazovorlik" },
            { en: "Complacent", uz: "O'zidan mamnun; beparvo" },
            { en: "Convoke", uz: "Yig'ilishga chaqirmoq" },
            { en: "Mocking", uz: "Masxara qiluvchi" },
            { en: "Prospect", uz: "Istiqbol; kutilayotgan imkoniyat" },
            { en: "Amicable", uz: "Do'stona; ahil" },
            { en: "Predecessor", uz: "O'tmishdosh; avvalgi lavozim egasi" },
            { en: "Deter", uz: "Qaytarmoq; yo'l qo'ymaslik" }
        ]
    },
    {
        name: "Set 10",
        words: [
            { en: "Indignation", uz: "G'azab; adolatsizlikdan ranjish" },
            { en: "Fetter", uz: "Kishanlamoq; cheklamoq" },
            { en: "Rigid", uz: "Qattiq; egilmas" },
            { en: "Cultivate", uz: "Rivojlantirmoq; yetishtirmoq" },
            { en: "Juvenile", uz: "Voyaga yetmagan; yosh" },
            { en: "Convulsion", uz: "Talvasa; keskin beixtiyor qisqarish" },
            { en: "Devise", uz: "O'ylab topmoq; ishlab chiqmoq" },
            { en: "Immure", uz: "Qamab qo'ymoq; izolyatsiya qilmoq" },
            { en: "Perturb", uz: "Bezovta qilmoq; tashvishga solmoq" },
            { en: "Solicitude", uz: "G'amxo'rlik; tashvish bilan e'tibor" },
            { en: "Pervasive", uz: "Keng tarqalgan; hamma joyga singib ketgan" },
            { en: "Tyranny", uz: "Zulm; mustabid boshqaruv" },
            { en: "Apprehensive", uz: "Xavotirlangan; hadiksiragan" },
            { en: "Provision", uz: "Ta'minot; shart; qoida" },
            { en: "Insolent", uz: "Surbet; hurmatsiz" },
            { en: "Consensus", uz: "Umumiy kelishuv; yakdil fikr" },
            { en: "Discord", uz: "Kelishmovchilik; nizo" },
            { en: "Complement (verb)", uz: "To'ldirmoq; mukammallashtirmoq" },
            { en: "Mortify", uz: "Qattiq uyaltirmoq; xijolat qilmoq" },
            { en: "Dissipate", uz: "Tarqatib yubormoq; yo'qotmoq" },
            { en: "Doctrine", uz: "Ta'limot; aqida" },
            { en: "Incomprehensible", uz: "Tushunarsiz; anglab bo'lmaydigan" },
            { en: "Recount", uz: "Hikoya qilib bermoq; bayon qilmoq" },
            { en: "Inefficacious", uz: "Samara bermaydigan; ta'sirsiz" },
            { en: "Adversary", uz: "Raqib; dushman" }
        ]
    },
    {
        name: "Set 11",
        words: [
            { en: "Endow", uz: "Iqtidor yoki xususiyat bilan ta'minlamoq" },
            { en: "Confound", uz: "Chalkashtirmoq; hayratda qoldirmoq" },
            { en: "Assert", uz: "Qat'iy ta'kidlamoq; da'vo qilmoq" },
            { en: "Undermine", uz: "Zaiflashtirmoq; putur yetkazmoq" },
            { en: "Paradox", uz: "Paradoks; ziddiyatli holat" },
            { en: "Apt", uz: "Mos; munosib; qobiliyatli" },
            { en: "Competent", uz: "Malakali; layoqatli" },
            { en: "Severity", uz: "Jiddiylik; og'irlik" },
            { en: "Dismay", uz: "Dahshat; tushkunlik" },
            { en: "Usurp", uz: "Noqonuniy egallab olmoq" },
            { en: "Nostalgic", uz: "O'tmishni sog'ingan; nostaljik" },
            { en: "Ornate", uz: "Bezakli; naqshinkor" },
            { en: "Hierarchy", uz: "Ierarxiya; pog'onali tizim" },
            { en: "Irrational", uz: "Aqlga zid; mantiqsiz" },
            { en: "Bluster", uz: "Dag'dag'a; maqtanchoq tahdid" },
            { en: "Subordinate", uz: "Bo'ysunuvchi; quyi darajadagi" },
            { en: "Malicious", uz: "Yovuz niyatli; zarar yetkazuvchi" },
            { en: "Amend", uz: "O'zgartirmoq; tuzatish kiritmoq" },
            { en: "Conform", uz: "Moslashmoq; qoidalarga rioya qilmoq" },
            { en: "Tout", uz: "Maqtamoq; targ'ib qilmoq" },
            { en: "Permeate", uz: "Singib ketmoq; butun joyga tarqalmoq" },
            { en: "Incantation", uz: "Sehrli afsun; sehrli so'zlar" },
            { en: "Impervious", uz: "Ta'sir o'tkazib bo'lmaydigan; o'tkazmaydigan" },
            { en: "Actuate", uz: "Harakatga keltirmoq; ishga tushirmoq" },
            { en: "Versatility", uz: "Ko'p qirralilik; moslashuvchanlik" }
        ]
    },
    {
        name: "Set 12",
        words: [
            { en: "Proclaim", uz: "E'lon qilmoq; tantanali ravishda bildirmoq" },
            { en: "Obeisance", uz: "Ta'zim; chuqur hurmat" },
            { en: "Modest", uz: "Kamtar; mo'tadil" },
            { en: "Adorn", uz: "Bezatmoq; ziynatlamoq" },
            { en: "Solitude", uz: "Yolg'izlik; tanholik" },
            { en: "Deplete", uz: "Kamaytirmoq; tugatmoq" },
            { en: "Solemn", uz: "Jiddiy; tantanavor" },
            { en: "Proponent", uz: "Tarafdor; qo'llab-quvvatlovchi" },
            { en: "Keen", uz: "O'tkir; kuchli; ziyrak" },
            { en: "Engulf", uz: "Butunlay qamrab olmoq; yutib yubormoq" },
            { en: "Diverge", uz: "Ajralmoq; farq qilmoq" },
            { en: "Squalid", uz: "Iflos; xarob; ayanchli" },
            { en: "Hypothetical", uz: "Faraziy; taxminiy" },
            { en: "Pressing", uz: "Shoshilinch; dolzarb" },
            { en: "Solicitation", uz: "So'rov; murojaat; talab" },
            { en: "Meddle", uz: "Aralashmoq; suqilmoq" },
            { en: "Coarse", uz: "Dag'al; qo'pol" },
            { en: "Reproach", uz: "Tanbeh bermoq; malomat" },
            { en: "Immerse", uz: "Sho'ng'imoq; chuqur berilmoq" },
            { en: "Clout", uz: "Ta'sir kuchi; nufuz" },
            { en: "Exacerbate", uz: "Yomonlashtirmoq; keskinlashtirmoq" },
            { en: "Dubious", uz: "Shubhali; ishonchsiz" },
            { en: "Plausible", uz: "Ishonarli; haqiqatga yaqin" },
            { en: "Notion", uz: "Tushuncha; fikr" },
            { en: "Impartial", uz: "Xolis; beg'araz" }
        ]
    },
    {
        name: "Set 13",
        words: [
            { en: "Swath", uz: "Keng tasma yoki maydon; katta qism" },
            { en: "Dabble", uz: "Havaskorona shug'ullanmoq; oz-moz urinib ko'rmoq" },
            { en: "Earnest", uz: "Jiddiy; samimiy" },
            { en: "Vitality", uz: "Hayotiy kuch; tetiklik" },
            { en: "Mimic", uz: "Taqlid qilmoq; o'xshatmoq" },
            { en: "Agitate", uz: "Bezovta qilmoq; qo'zg'atmoq" },
            { en: "Practical", uz: "Amaliy; foydali" },
            { en: "Ominous", uz: "Xavf-xatarni bildiruvchi; mash'um" },
            { en: "Dominion", uz: "Hukmronlik; nazorat" },
            { en: "Pretense", uz: "Soxtalik; bahona" },
            { en: "Egocentric", uz: "Faqat o'zini o'ylaydigan; xudbin" },
            { en: "Exploit", uz: "Foydalanmoq; ekspluatatsiya qilmoq" },
            { en: "Comprise", uz: "O'z ichiga olmoq; tashkil topmoq" },
            { en: "Plight", uz: "Og'ir ahvol; mushkul vaziyat" },
            { en: "Exemplify", uz: "Misol bilan ko'rsatmoq; namoyon etmoq" },
            { en: "Momentous", uz: "Juda muhim; tarixiy ahamiyatga ega" },
            { en: "Reverberate", uz: "Aks-sado bermoq; kuchli ta'sir ko'rsatmoq" },
            { en: "Paternal", uz: "Otaga oid; otalarcha" },
            { en: "Lament", uz: "Afsuslanmoq; motam tutmoq" },
            { en: "Mediation", uz: "Vositachilik; hakamlik" },
            { en: "Miser", uz: "Xasis; ziqna" },
            { en: "Supple", uz: "Egiluvchan; moslashuvchan" },
            { en: "Oblivious", uz: "Beparvo; payqamay qoladigan" },
            { en: "Sullen", uz: "Xomush; tund" },
            { en: "Imperative", uz: "Juda zarur; shart" }
        ]
    },
    {
        name: "Set 14",
        words: [
            { en: "Reminisce", uz: "O'tmishni eslamoq; xotiralarni yodga olmoq" },
            { en: "Tranquil", uz: "Tinch; osoyishta" },
            { en: "Cleave", uz: "Yopishmoq; mahkam bog'lanmoq" },
            { en: "Reluctance", uz: "Istamaslik; ikkilanish" },
            { en: "Misgiving", uz: "Shubha; xavotir" },
            { en: "Sparse", uz: "Siyrak; kam" },
            { en: "Progenitor", uz: "Ajdod; asoschi" },
            { en: "Absurd", uz: "Bema'ni; aqlga sig'maydigan" },
            { en: "Premise", uz: "Asosiy taxmin; shart" },
            { en: "Scrutinize", uz: "Sinchiklab tekshirmoq" },
            { en: "Supplemental", uz: "Qo'shimcha; to'ldiruvchi" },
            { en: "Poignant", uz: "Ta'sirli; yurakka tegadigan" },
            { en: "Obscure", uz: "Noaniq; mashhur bo'lmagan" },
            { en: "Ancestral", uz: "Ajdodlarga oid; merosiy" },
            { en: "Gregarious", uz: "Kirishimli; odamovi bo'lmagan" },
            { en: "Exert", uz: "Kuch sarflamoq; ta'sir ko'rsatmoq" },
            { en: "Vigorous", uz: "Kuchli; g'ayratli" },
            { en: "Entreat", uz: "Yolvormoq; iltimos qilmoq" },
            { en: "Desolation", uz: "Vayronalik; huvillaganlik" },
            { en: "Notorious", uz: "Yomon nom chiqargan; badnom" },
            { en: "Induce", uz: "Sabab bo'lmoq; undamoq" },
            { en: "Pompous", uz: "Dimog'dor; dabdabali" },
            { en: "Disparage", uz: "Kamsitmoq; yomonlamoq" },
            { en: "Intact", uz: "Butun; shikastlanmagan" },
            { en: "Verdict", uz: "Hukm; qaror" }
        ]
    },
    {
        name: "Set 15",
        words: [
            { en: "Mundane", uz: "Oddiy; kundalik" },
            { en: "Spur", uz: "Rag'batlantirmoq; turtki bermoq" },
            { en: "Sentinel", uz: "Qo'riqchi; kuzatuvchi" },
            { en: "Convey", uz: "Yetkazmoq; ifoda etmoq" },
            { en: "Render", uz: "Aylantirmoq; taqdim etmoq" },
            { en: "Manifest", uz: "Oshkor qilmoq; namoyon bo'lmoq" },
            { en: "Continuum", uz: "Uzluksiz ketma-ketlik; davomiylik" },
            { en: "Redress", uz: "Tuzatmoq; zararni qoplamoq" },
            { en: "Underscore", uz: "Ta'kidlamoq; alohida ko'rsatmoq" },
            { en: "Enfeeble", uz: "Zaiflashtirmoq" },
            { en: "Disdain", uz: "Mensimaslik; nafrat" },
            { en: "Flatter", uz: "Xushomad qilmoq" },
            { en: "Posterity", uz: "Kelajak avlodlar; zurriyot" },
            { en: "Sustain", uz: "Saqlab turmoq; qo'llab-quvvatlamoq" },
            { en: "Sheer", uz: "Mutlaq; juda katta; tik" },
            { en: "Assess", uz: "Baholamoq; aniqlamoq" },
            { en: "Artisan", uz: "Hunarmand; mohir usta" },
            { en: "Subtle", uz: "Nozik; sezilmas" },
            { en: "Repudiate", uz: "Rad etmoq; inkor qilmoq" },
            { en: "Meander", uz: "Aylanma yo'l bilan oqmoq; aylanib yurmoq" },
            { en: "Effectual", uz: "Samarali; natijali" },
            { en: "Meager", uz: "Kam; oz; yetarli bo'lmagan" },
            { en: "Tedious", uz: "Zerikarli; uzoq va mashaqqatli" },
            { en: "Calibrate", uz: "Kalibrlamoq; aniq sozlamoq" },
            { en: "Potent", uz: "Kuchli; ta'sirchan" }
        ]
    },
    {
        name: "Set 16",
        words: [
            { en: "Conducive", uz: "Qulay sharoit yaratadigan; yordam beruvchi" },
            { en: "Reserved", uz: "Bosiq; kamgap; tortinchoq" },
            { en: "Medley", uz: "Aralashma; qorishiq to'plam" },
            { en: "Advocate", uz: "Himoya qilmoq; tarafdor" },
            { en: "Undulate", uz: "To'lqinlanmoq; tebranmoq" },
            { en: "Magnitude", uz: "Ko'lam; kattalik; miqyos" },
            { en: "Aggrandize", uz: "Ulug'lamoq; mavqeini oshirmoq" },
            { en: "Pummel", uz: "Qattiq do'pposlamoq; ketma-ket urmoq" },
            { en: "Timid", uz: "Qo'rqoq; tortinchoq" },
            { en: "Bias", uz: "Tarafkashlik; og'ish" },
            { en: "Refine", uz: "Takomillashtirmoq; tozalamoq" },
            { en: "Oscillate", uz: "Tebranmoq; bir holatdan boshqasiga o'tmoq" },
            { en: "Esteem", uz: "Hurmat; qadrlamoq" },
            { en: "Displace", uz: "O'rnidan siljitmoq; siqib chiqarmoq" },
            { en: "Pulpit", uz: "Minbar; voizlik joyi" },
            { en: "Ingenious", uz: "Zukko; topqir; ixtirochi" },
            { en: "Constitute", uz: "Tashkil etmoq; tashkil qilmoq" },
            { en: "Insatiable", uz: "Qondirib bo'lmaydigan; to'ymas" },
            { en: "Volition", uz: "O'z xohishi; iroda" },
            { en: "Relish", uz: "Zavqlanmoq; maza qilmoq" },
            { en: "Facilitate", uz: "Osonlashtirmoq; yordam bermoq" },
            { en: "Threshold", uz: "Ostona; chegara; boshlanish nuqtasi" },
            { en: "Reform", uz: "Isloh qilmoq; islohot" },
            { en: "Sneer", uz: "Masxarali kulmoq; istehzo" },
            { en: "Profound", uz: "Chuqur; teran; ulkan" }
        ]
    }
];

let unlockedCount = parseInt(localStorage.getItem('sat_unlocked_sets')) || 1;
let bestScores = JSON.parse(localStorage.getItem('sat_best_scores')) || {};

let currentSetIndex = 0;
let quizQuestions = [];
let currentQIndex = 0;
let score = 0;

const allTranslations = vocabSets.flatMap(s => s.words.map(w => w.uz));

function switchView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
}

function showHome() {
    renderSets();
    switchView('home-view');
}

function renderSets() {
    const container = document.getElementById('sets-container');
    container.innerHTML = '';

    vocabSets.forEach((set, idx) => {
        const isLocked = idx >= unlockedCount;
        const best = bestScores[idx];
        const card = document.createElement('div');
        card.className = `set-card ${isLocked ? 'locked' : ''}`;
        
        let badgeHtml = '';
        if (isLocked) {
            badgeHtml = `<span class="badge badge-lock">🔒 Qulflangan</span>`;
        } else if (best !== undefined && best > 14) {
            badgeHtml = `<span class="badge badge-pass">✓ O'tilgan (${best}/25)</span>`;
        } else {
            badgeHtml = `<span class="badge badge-open">Ochiq ${best !== undefined ? `(${best}/25)` : ''}</span>`;
        }

        card.innerHTML = `
            <div class="set-title">
                <span>${set.name}</span>
                <span>${isLocked ? '🔒' : '📖'}</span>
            </div>
            <div class="set-status">25 ta SAT so'zi</div>
            ${badgeHtml}
        `;

        card.onclick = () => {
            if (isLocked) {
                alert(`Avval ${vocabSets[idx - 1].name} bo'limidan kamida 15 ta (14 tadan ko'p) to'g'ri javob topishingiz kerak!`);
            } else {
                openStudy(idx);
            }
        };

        container.appendChild(card);
    });
}

function openStudy(setIdx) {
    currentSetIndex = setIdx;
    const set = vocabSets[setIdx];
    document.getElementById('study-title').innerText = `${set.name} — So'zlarni takrorlash`;
    
    const tbody = document.getElementById('study-table-body');
    tbody.innerHTML = '';
    set.words.forEach((w, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td class="word-en">${w.en}</td>
                <td>${w.uz}</td>
            </tr>
        `;
    });

    switchView('study-view');
    window.scrollTo(0, 0);
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function startQuiz() {
    const setWords = vocabSets[currentSetIndex].words;
    quizQuestions = shuffleArray(setWords).map(wordObj => {
        const wrongPool = allTranslations.filter(t => t !== wordObj.uz);
        const wrongOptions = shuffleArray(wrongPool).slice(0, 3);
        const options = shuffleArray([wordObj.uz, ...wrongOptions]);
        return {
            en: wordObj.en,
            correct: wordObj.uz,
            options: options
        };
    });

    currentQIndex = 0;
    score = 0;
    switchView('quiz-view');
    renderQuestion();
}

function renderQuestion() {
    const q = quizQuestions[currentQIndex];
    document.getElementById('quiz-progress-text').innerText = `Savol: ${currentQIndex + 1} / 25`;
    document.getElementById('quiz-score-live').innerText = `To'g'ri: ${score}`;
    document.getElementById('progress-fill').style.width = `${((currentQIndex) / 25) * 100}%`;
    document.getElementById('question-word').innerText = q.en;

    const optionsDiv = document.getElementById('options-container');
    optionsDiv.innerHTML = '';

    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => handleAnswer(btn, opt, q.correct);
        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(selectedBtn, chosen, correct) {
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);

    if (chosen === correct) {
        selectedBtn.classList.add('correct');
        score++;
        document.getElementById('quiz-score-live').innerText = `To'g'ri: ${score}`;
    } else {
        selectedBtn.classList.add('wrong');
        allBtns.forEach(b => {
            if (b.innerText === correct) b.classList.add('correct');
        });
    }

    setTimeout(() => {
        currentQIndex++;
        if (currentQIndex < 25) {
            renderQuestion();
        } else {
            finishQuiz();
        }
    }, 900);
}

function finishQuiz() {
    document.getElementById('progress-fill').style.width = '100%';
    document.getElementById('final-score').innerText = score;

    if (bestScores[currentSetIndex] === undefined || score > bestScores[currentSetIndex]) {
        bestScores[currentSetIndex] = score;
        localStorage.setItem('sat_best_scores', JSON.stringify(bestScores));
    }

    const gradeEl = document.getElementById('grade-label');
    const msgEl = document.getElementById('unlock-message');

    if (score > 20) {
        gradeEl.innerText = "A'lo";
        gradeEl.style.color = "var(--success)";
    } else if (score > 14) {
        gradeEl.innerText = "Yaxshi, lekin takrorlash kerak";
        gradeEl.style.color = "var(--warning)";
    } else {
        gradeEl.innerText = "Yomon, takrorlang";
        gradeEl.style.color = "var(--danger)";
    }

    if (score > 14) {
        if (currentSetIndex + 1 === unlockedCount && unlockedCount < vocabSets.length) {
            unlockedCount++;
            localStorage.setItem('sat_unlocked_sets', unlockedCount);
            msgEl.style.background = "#d1fae5";
            msgEl.style.color = "#065f46";
            msgEl.innerText = `Tabriklaymiz! 14 tadan ko'p natija qayd etdingiz. Endi ${vocabSets[currentSetIndex + 1].name} bo'limi ochildi!`;
        } else if (unlockedCount === vocabSets.length && currentSetIndex === vocabSets.length - 1) {
            msgEl.style.background = "#d1fae5";
            msgEl.style.color = "#065f46";
            msgEl.innerText = "Ajoyib! Siz barcha 16 ta bo'limni muvaffaqiyatli yakunladingiz!";
        } else {
            msgEl.style.background = "#e0e7ff";
            msgEl.style.color = "#3730a3";
            msgEl.innerText = "Keyingi bo'lim allaqachon ochiq. Davom etishingiz mumkin!";
        }
    } else {
        msgEl.style.background = "#fee2e2";
        msgEl.style.color = "#991b1b";
        msgEl.innerText = "Keyingi bo'limga o'tish uchun kamida 15 ta (14 tadan ko'p) savolga to'g'ri javob berishingiz kerak. So'zlarni qayta takrorlab urinib ko'ring!";
    }

    switchView('result-view');
}

// Boshlang'ich yuklash
renderSets();
