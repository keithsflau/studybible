/**
 * 聖樂教室 — 輕量目錄（首屏只載入此檔）
 * 篇章正文見 data/intro.js 等，聖詩詳課見 data/hymns-a.js、hymns-b.js，按需懶載入。
 */
window.SACRED_MUSIC_CATALOG = {
  title: "聖樂教室",
  titleEn: "An Evangelical Classroom for Sacred Music",
  lead:
    "敬拜是回應神的啟示，而不是製造氣氛。這個課程以聖經為根基，陪你從聖經中的詩歌走到宗教改革時期的會眾詩歌，再看英語聖詩的黃金時代、中文聖詩，以及怎樣分辨當代的敬拜音樂。音樂要服事神的話；會眾一同歌唱，比台上的表演更寶貴。",
  verse: {
    zh: "當用詩章、頌詞、靈歌，彼此對說，口唱心和地讚美主。",
    ref: "以弗所書 5:19"
  },
  hero: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Long_Room_Interior%2C_Trinity_College_Dublin%2C_Ireland_-_Diliff.jpg/1280px-Long_Room_Interior%2C_Trinity_College_Dublin%2C_Ireland_-_Diliff.jpg",
    alt: "都柏林三一學院的長廊圖書館",
    credit: "Photo: Diliff, Trinity College Dublin Long Room, CC BY-SA"
  },
  featuredId: "amazing-grace",
  featuredImage:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/GeorgeWhitefield.jpg/640px-GeorgeWhitefield.jpg",
  occasions: ["主日", "聖餐", "受難", "復活", "聖誕", "宣教", "喪禮", "認罪", "差遣", "三一", "見證"],
  chapters: [
    {
      id: "intro",
      no: "01",
      kind: "essay",
      kindLabel: "神學導論",
      title: "甚麼是聖樂？",
      titleEn: "What Is Sacred Music?",
      era: "從聖經看聖樂",
      blurb:
        "敬拜是回應神的啟示。歌詞必須合乎聖經；音樂要服事神的話，而不是蓋過神的話。我們重視會眾一同歌唱，以讚美三一神為中心，也小心避免娛樂化和表演化。",
      tone: "linear-gradient(135deg,#1d2a4a,#6b4c7a)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Good_shepherd_01b_close.jpg/800px-Good_shepherd_01b_close.jpg"
    },
    {
      id: "scripture",
      no: "02",
      kind: "essay",
      kindLabel: "聖經課",
      title: "聖經中的聖樂",
      titleEn: "Sacred Song in Scripture",
      era: "從出埃及到新天新地",
      blurb:
        "從詩篇、出埃及記十五章、歷代志中的聖殿樂班、以弗所書 5:19、歌羅西書 3:16，到啟示錄中的詩歌。聖樂並不是後來教會的發明，而是神的百姓對祂救贖的回應。",
      tone: "linear-gradient(135deg,#3d4f3a,#8b7355)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Scriptorium-monk-2.jpg/800px-Scriptorium-monk-2.jpg",
      relatedHymns: ["praise-to-the-lord", "holy-holy-holy", "how-great-thou-art"]
    },
    {
      id: "early",
      no: "03",
      kind: "essay",
      kindLabel: "歷史巡禮",
      title: "早期教會與額我略聖詠",
      titleEn: "The Early Church & Gregorian Chant",
      era: "第一至第十世紀",
      blurb:
        "安布羅斯的詩歌、奧古斯丁的眼淚，以及額我略聖詠。我們帶著分辨去欣賞：學習其中的敬畏、對經文的重視和會眾能跟唱的簡樸，卻不把禮儀本身看作救恩。",
      tone: "linear-gradient(135deg,#3f2a1a,#8a5a2b)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Scriptorium-monk-2.jpg/800px-Scriptorium-monk-2.jpg",
      relatedHymns: ["o-sacred-head", "be-thou-my-vision", "all-creatures"]
    },
    {
      id: "reformation",
      no: "04",
      kind: "essay",
      kindLabel: "歷史巡禮",
      title: "宗教改革聖詩",
      titleEn: "Reformation Song",
      era: "第十六世紀",
      blurb:
        "路德把福音放回會眾的口中；加爾文以韻文詩篇守護敬拜的簡樸。這是一次會眾歌唱的更新：神的話不再只屬於詩班。",
      tone: "linear-gradient(135deg,#4c1d12,#b45309)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Lucas_Cranach_d.%C3%84._-_Martin_Luther%2C_1528_%28Veste_Coburg%29.jpg/640px-Lucas_Cranach_d.%C3%84._-_Martin_Luther%2C_1528_%28Veste_Coburg%29.jpg",
      relatedHymns: ["mighty-fortress", "praise-to-the-lord", "all-creatures"]
    },
    {
      id: "english",
      no: "05",
      kind: "essay",
      kindLabel: "歷史巡禮",
      title: "英語聖詩黃金時代",
      titleEn: "The English Hymn Golden Age",
      era: "第十八至十九世紀",
      blurb:
        "瓦茨讓新約教會用自己的語言歌唱；衛斯理把稱義的喜樂寫進會眾能唱出來的旋律；牛頓和古柏在奧尼堂區的牧養中，唱出了神的恩典。",
      tone: "linear-gradient(135deg,#1e3a4c,#4a7c9b)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/GeorgeWhitefield.jpg/640px-GeorgeWhitefield.jpg",
      relatedHymns: ["when-i-survey", "and-can-it-be", "amazing-grace", "come-thou-fount"]
    },
    {
      id: "gospel",
      no: "06",
      kind: "essay",
      kindLabel: "歷史巡禮",
      title: "福音詩歌與中文聖詩",
      titleEn: "Gospel Song & the Chinese Hymn",
      era: "十九世紀至今",
      blurb:
        "慕迪和桑基、芬尼·克羅斯比，以及宣教士的翻譯、中文聖詩和今天的華人教會。福音要讓一般的會眾也能用母語唱出來。",
      tone: "linear-gradient(135deg,#14532d,#0f766e)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/John_Bunyan.jpg/640px-John_Bunyan.jpg",
      relatedHymns: ["to-god-be-glory", "blessed-assurance", "just-as-i-am", "in-the-cross"]
    },
    {
      id: "contemporary",
      no: "07",
      kind: "essay",
      kindLabel: "歷史巡禮",
      title: "當代敬拜的益處與危機",
      titleEn: "Contemporary Worship: Gift and Trial",
      era: "二十世紀後期至今",
      blurb:
        "容易唱嗎？神學有深度嗎？會眾能參與嗎？有沒有變成表演？當代詩歌可以成為教會的新詩篇，也可能把敬拜變成演唱會。分辨，是牧者的責任。",
      tone: "linear-gradient(135deg,#312e81,#6d28d9)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Open_book_nae_02.jpg/800px-Open_book_nae_02.jpg",
      relatedHymns: ["in-christ-alone", "how-great-thou-art", "great-faithfulness"]
    },
    {
      id: "hymns",
      no: "08",
      kind: "hymns",
      kindLabel: "精選課",
      title: "聖詩精選課",
      titleEn: "Thirty Hymn Lessons",
      era: "三十首經典聖詩",
      blurb:
        "三十首經典聖詩：中英文曲名、詞曲作者、神學主題、詳細介紹、公開領域的全部歌詞（原文和教學用中譯），以及使用場合和帶領提示。受版權保護的當代作品，只引用極短的教學句子。",
      tone: "linear-gradient(135deg,#1b2436,#5b4a2e)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Open_book_nae_02.jpg/800px-Open_book_nae_02.jpg"
    },
    {
      id: "planning",
      no: "09",
      kind: "essay",
      kindLabel: "實務課",
      title: "敬拜策劃實務",
      titleEn: "Planning the Sunday Service",
      era: "教會年曆與聖道邏輯",
      blurb:
        "按教會年曆和講道主題選詩歌；由序樂、宣召、認罪、聽道、回應、聖餐到差遣的次序；詩班、敬拜隊和會眾的角色；樂器的運用和簡樸的敬拜。",
      tone: "linear-gradient(135deg,#1e293b,#334155)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/C.S.Lewis.JPG/640px-C.S.Lewis.JPG"
    },
    {
      id: "criteria",
      no: "10",
      kind: "essay",
      kindLabel: "評鑑課",
      title: "評估詩歌的標準",
      titleEn: "An Evangelical Rubric",
      era: "怎樣決定唱或不唱",
      blurb:
        "神學是否合乎聖經？是否以基督為中心？會眾能否唱？旋律是否服事歌詞？情感是否健康？是否把榮耀歸給神，而不是歸給表演者？",
      tone: "linear-gradient(135deg,#3b1220,#9f1239)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Good_shepherd_01b_close.jpg/800px-Good_shepherd_01b_close.jpg"
    }
  ],
  hymns: [
    { id: "amazing-grace", pack: "hymns-a", n: 1, titleZh: "奇異恩典", titleEn: "Amazing Grace", lyricist: "John Newton 約翰·牛頓", composer: "NEW BRITAIN（美國民間調，1831 年刊出）", year: "1779", theme: "恩典與悔改", meter: "8.6.8.6 (C.M.)", key: "G / F 大調", tempo: "♩ = 72–84，敘事而不拖沓", occasions: ["主日", "見證", "喪禮", "認罪"], blurb: "一位曾經販賣奴隸的人蒙恩後所寫的見證：「我曾失喪，今被尋回。」" },
    { id: "mighty-fortress", pack: "hymns-a", n: 2, titleZh: "堅固保障", titleEn: "A Mighty Fortress Is Our God / Ein feste Burg", lyricist: "Martin Luther 馬丁·路德", composer: "EIN FESTE BURG（路德，約 1529）", year: "約 1529", theme: "上帝主權與屬靈爭戰", meter: "8.7.8.7.6.6.6.6.7", key: "C / D 大調", tempo: "♩ = 96–108，堅定如行進", occasions: ["主日", "宗教改革主日", "差遣"], blurb: "宗教改革時期的信心之歌：我們的保障是神自己，而不是人的勇氣。" },
    { id: "holy-holy-holy", pack: "hymns-a", n: 3, titleZh: "聖哉聖哉聖哉", titleEn: "Holy, Holy, Holy", lyricist: "Reginald Heber 希伯", composer: "NICAEA（John B. Dykes, 1861）", year: "1826", theme: "三一頌讚", meter: "11.12.12.10", key: "D 大調", tempo: "♩ = 88–100，莊嚴而不僵硬", occasions: ["主日", "三一", "宣召"], blurb: "以賽亞書六章和啟示錄四章的回響，很適合作主日的第一首詩歌：敬拜從「聖哉」開始。" },
    { id: "when-i-survey", pack: "hymns-a", n: 4, titleZh: "每當我思想奇妙十字架", titleEn: "When I Survey the Wondrous Cross", lyricist: "Isaac Watts 以撒·瓦茨", composer: "HAMBURG / ROCKINGHAM", year: "1707", theme: "十架與獻上", meter: "8.8.8.8 (L.M.)", key: "F / E♭ 大調", tempo: "♩ = 68–80，默想速度", occasions: ["聖餐", "受難", "主日"], blurb: "英語聖詩中最含蓄、也最深刻的十架默想：萬有若歸我，仍嫌太少。" },
    { id: "and-can-it-be", pack: "hymns-a", n: 5, titleZh: "何能如此", titleEn: "And Can It Be That I Should Gain", lyricist: "Charles Wesley 查理·衛斯理", composer: "SAGINA（Thomas Campbell, 1825）", year: "1738", theme: "稱義與釋放", meter: "8.8.8.8.8.8", key: "G 大調", tempo: "♩ = 100–112，喜樂而清楚", occasions: ["主日", "復活", "見證"], blurb: "衛斯理悔改那一年的驚嘆：永活之神竟為我死，捆鎖我的鎖鏈脫落了。" },
    { id: "how-great-thou-art", pack: "hymns-a", n: 6, titleZh: "祢真偉大", titleEn: "How Great Thou Art / O store Gud", lyricist: "Carl Boberg；英譯 Stuart K. Hine", composer: "瑞典民謠調", year: "1885／1949 英譯", theme: "創造與救贖的敬畏", meter: "11.10.11.10 與副歌", key: "B♭ / A 大調", tempo: "♩ = 72–84，由默觀推向頌讚", occasions: ["主日", "宣教", "喪禮"], copyright: true, blurb: "從雷雨中讚嘆神的偉大，一直唱到各各他。英譯和通行的中譯大多受版權保護。" },
    { id: "it-is-well", pack: "hymns-a", n: 7, titleZh: "我心靈得安寧", titleEn: "It Is Well with My Soul", lyricist: "Horatio Spafford 斯皮福", composer: "VILLE DU HAVRE（P. P. Bliss, 1876）", year: "1873", theme: "苦難中的平安", meter: "11.8.11.9 與副歌", key: "C / D♭ 大調", tempo: "♩ = 76–88，穩而不甜膩", occasions: ["喪禮", "主日", "安慰"], blurb: "大西洋海難之後的信心宣認：平安不在於環境，而在於十字架所成就的義。" },
    { id: "great-faithfulness", pack: "hymns-a", n: 8, titleZh: "祢信實何廣大", titleEn: "Great Is Thy Faithfulness", lyricist: "Thomas O. Chisholm 奇澤姆", composer: "FAITHFULNESS（William Runyan, 1923）", year: "1923", theme: "上帝的信實", meter: "11.10.11.10 與副歌", key: "E♭ / D 大調", tempo: "♩ = 80–92，溫厚如晨禱", occasions: ["主日", "新年", "喪禮"], blurb: "耶利米哀歌 3:23 的會眾詩歌：每天早晨都有新的憐憫。" },
    { id: "be-thou-my-vision", pack: "hymns-a", n: 9, titleZh: "求主作我異象", titleEn: "Be Thou My Vision / Rop tú mo baile", lyricist: "古愛爾蘭；英譯 Mary Byrne / Eleanor Hull", composer: "SLANE（愛爾蘭民謠）", year: "約八世紀／1912 英譯", theme: "專心愛主", meter: "10.10.10.10", key: "E♭ / D 大調", tempo: "♩ = 84–96，行進如朝聖", occasions: ["主日", "差遣", "獻身"], blurb: "一首專一愛主的禱告：祢是我的異象、我的智慧、我的產業。" },
    { id: "all-hail-power", pack: "hymns-a", n: 10, titleZh: "擁戴歌", titleEn: "All Hail the Power of Jesus' Name", lyricist: "Edward Perronet 佩羅內", composer: "CORONATION / DIADEM / MILES LANE", year: "1779", theme: "基督的王權", meter: "8.6.8.6.8.6", key: "G / F 大調", tempo: "♩ = 96–108，加冕進行曲", occasions: ["主日", "升天", "差遣"], blurb: "天上地下一切的膝都要向主跪拜：這是預嘗末後的敬拜。" },
    { id: "crown-him", pack: "hymns-a", n: 11, titleZh: "當戴冠冕", titleEn: "Crown Him with Many Crowns", lyricist: "Matthew Bridges / Godfrey Thring", composer: "DIADEMATA（George Elvey, 1868）", year: "1851／1874", theme: "基督的多面榮耀", meter: "6.6.8.6 D (S.M.D.)", key: "D / E♭ 大調", tempo: "♩ = 100–112，光明而穩", occasions: ["主日", "復活", "升天"], blurb: "羔羊配得許多冠冕：生命之主、和平之君、慈愛之主，每一節述說基督的一個面向。" },
    { id: "church-foundation", pack: "hymns-a", n: 12, titleZh: "教會唯一的根基", titleEn: "The Church's One Foundation", lyricist: "Samuel J. Stone 斯通", composer: "AURELIA（Samuel Wesley, 1864）", year: "1866", theme: "教會論", meter: "7.6.7.6 D", key: "E♭ / D 大調", tempo: "♩ = 88–100，莊重如信經", occasions: ["主日", "教會節期", "聖餐"], blurb: "寫於教義爭論的年代：教會唯一的根基，是耶穌基督。" },
    { id: "rock-of-ages", pack: "hymns-a", n: 13, titleZh: "萬古磐石", titleEn: "Rock of Ages, Cleft for Me", lyricist: "Augustus Toplady 托普雷迪", composer: "TOPLADY / REDHEAD NO. 76", year: "1776", theme: "稱義與隱藏", meter: "7.7.7.7.7.7", key: "B♭ / A 大調", tempo: "♩ = 72–84，懇求而不感傷", occasions: ["聖餐", "認罪", "喪禮"], blurb: "雙手空空，來到那為我裂開的磐石：功勞、眼淚和熱心，都不能贖罪。" },
    { id: "just-as-i-am", pack: "hymns-a", n: 14, titleZh: "照我本相", titleEn: "Just As I Am", lyricist: "Charlotte Elliott 艾略特", composer: "WOODWORTH（William Bradbury, 1849）", year: "1835", theme: "邀請與稱義", meter: "8.8.8.6", key: "D / E♭ 大調", tempo: "♩ = 76–88，懇切而安靜", occasions: ["認罪", "聖餐", "宣教"], blurb: "一位久病的女子所寫的詩：照著我本來的樣子，來到神的羔羊面前。" },
    { id: "what-a-friend", pack: "hymns-a", n: 15, titleZh: "耶穌恩友", titleEn: "What a Friend We Have in Jesus", lyricist: "Joseph Scriven 斯克里文", composer: "CONVERSE（Charles Converse, 1868）", year: "約 1855", theme: "禱告與安慰", meter: "8.7.8.7 D", key: "F / G 大調", tempo: "♩ = 84–96，親切而不輕佻", occasions: ["主日", "喪禮", "探訪"], blurb: "原是寫給病中母親的一封家書，後來成為普世教會傳唱的禱告詩歌。" },
    { id: "to-god-be-glory", pack: "hymns-b", n: 16, titleZh: "榮耀都歸於主", titleEn: "To God Be the Glory", lyricist: "Fanny J. Crosby 芬尼·克羅斯比", composer: "TO GOD BE THE GLORY（W. H. Doane, 1875）", year: "1875", theme: "救贖與頌讚", meter: "11.11.11.11 與副歌", key: "A♭ / G 大調", tempo: "♩ = 104–116，歡慶而咬字清楚", occasions: ["主日", "宣教", "差遣"], blurb: "失明的女詩人把約翰福音 3:16 唱成會眾的凱歌：一切榮耀都歸給神。" },
    { id: "praise-to-the-lord", pack: "hymns-b", n: 17, titleZh: "讚美上主大君王", titleEn: "Praise to the Lord, the Almighty / Lobe den Herren", lyricist: "Joachim Neander 尼安德", composer: "LOBE DEN HERREN（1665）", year: "1680", theme: "創造中的讚美", meter: "14.14.4.7.8", key: "G / F 大調", tempo: "♩ = 100–112，翱翔而穩", occasions: ["主日", "宣召", "收成"], blurb: "德國敬虔運動的晨歌：讚美那位作你健康和保障的君王。" },
    { id: "come-thou-fount", pack: "hymns-b", n: 18, titleZh: "萬福源頭", titleEn: "Come, Thou Fount of Every Blessing", lyricist: "Robert Robinson 魯賓遜", composer: "NETTLETON（美國民間，1813）", year: "1758", theme: "恩典與易遊移的心", meter: "8.7.8.7 D", key: "D / E♭ 大調", tempo: "♩ = 92–104，溫暖如見證", occasions: ["主日", "聖餐", "認罪"], blurb: "求恩典把我緊緊繫在主身上，因為我的心很容易偏離。" },
    { id: "in-christ-alone", pack: "hymns-b", n: 19, titleZh: "在基督裡", titleEn: "In Christ Alone", lyricist: "Stuart Townend / Keith Getty", composer: "Keith Getty", year: "2001", theme: "基督中心的救贖史", meter: "8.8.8.8 D", key: "D / E♭ 大調", tempo: "♩ = 68–76，敘事如信經", occasions: ["主日", "聖餐", "復活"], copyright: true, blurb: "一首可以唱出來的信仰告白，神學扎實。歌詞和編曲都受版權保護，本課只引用極短的教學句子。" },
    { id: "in-the-cross", pack: "hymns-b", n: 20, titleZh: "十字架永是我的榮耀", titleEn: "In the Cross of Christ I Glory", lyricist: "John Bowring 包令", composer: "RATHBUN（Ithamar Conkey, 1849）", year: "1825", theme: "十架為榮耀", meter: "8.7.8.7", key: "B♭ / A♭ 大調", tempo: "♩ = 80–92，明亮而收斂", occasions: ["聖餐", "受難", "主日"], blurb: "華人教會非常熟悉的十架詩歌：在患難中，仍以十字架為唯一的誇耀。" },
    { id: "deep-deep-love", pack: "hymns-b", n: 21, titleZh: "主愛長闊高深", titleEn: "O the Deep, Deep Love of Jesus", lyricist: "Samuel Trevor Francis 弗朗西斯", composer: "EBENEZER / TON-Y-BOTEL（Thomas Williams, 1890）", year: "1875", theme: "基督的愛", meter: "8.7.8.7 D", key: "F 小調", tempo: "♩ = 84–96，如潮水推進", occasions: ["聖餐", "主日", "宣教"], blurb: "以弗所書 3:18 的海洋意象：主的愛又深又闊，浩大而永恆。" },
    { id: "joy-to-the-world", pack: "hymns-b", n: 22, titleZh: "普世歡騰", titleEn: "Joy to the World", lyricist: "Isaac Watts 以撒·瓦茨", composer: "ANTIOCH（據韓德爾改編）", year: "1719", theme: "基督作王", meter: "8.6.8.6 擴充", key: "D / C 大調", tempo: "♩ = 100–116，歡慶而有重量", occasions: ["聖誕", "主日", "降臨期"], blurb: "原是詩篇九十八篇的意譯：全地都要向已經來臨的君王歡呼。" },
    { id: "christ-risen", pack: "hymns-b", n: 23, titleZh: "基督已經復活", titleEn: "Christ the Lord Is Risen Today", lyricist: "Charles Wesley 查理·衛斯理", composer: "EASTER HYMN（Lyra Davidica, 1708）", year: "1739", theme: "復活", meter: "7.7.7.7 與阿利路亞", key: "C / D 大調", tempo: "♩ = 108–120，光明的宣告", occasions: ["復活", "主日", "喪禮"], blurb: "每一行結尾的「阿利路亞」，都是空墳墓前的歡呼。" },
    { id: "o-sacred-head", pack: "hymns-b", n: 24, titleZh: "聖首受重傷", titleEn: "O Sacred Head, Now Wounded / O Haupt voll Blut und Wunden", lyricist: "中世紀默想；Paul Gerhardt 德譯", composer: "PASSION CHORALE（Hassler / 巴赫和聲）", year: "1656 德譯", theme: "基督受苦", meter: "7.6.7.6 D", key: "C 小調 / D 小調", tempo: "♩ = 60–72，受難默想", occasions: ["受難", "聖餐", "週五"], blurb: "因巴赫的《馬太受難曲》而廣為人知：安靜地凝望那為我受傷的主。" },
    { id: "abide-with-me", pack: "hymns-b", n: 25, titleZh: "與我同住", titleEn: "Abide with Me", lyricist: "Henry Francis Lyte 萊特", composer: "EVENTIDE（W. H. Monk, 1861）", year: "1847", theme: "臨終與同在", meter: "10.10.10.10", key: "E♭ / D 大調", tempo: "♩ = 68–80，黃昏禱告", occasions: ["喪禮", "晚堂", "主日"], blurb: "一位患病牧者最後的懇求：在萬事變遷之中，求那永不改變的主與我同住。" },
    { id: "blessed-assurance", pack: "hymns-b", n: 26, titleZh: "有福的確據", titleEn: "Blessed Assurance", lyricist: "Fanny J. Crosby 芬尼·克羅斯比", composer: "ASSURANCE（Phoebe Knapp, 1873）", year: "1873", theme: "救恩確據", meter: "9.10.9.9 與副歌", key: "D / C 大調", tempo: "♩ = 92–104，見證的步伐", occasions: ["主日", "見證", "宣教"], blurb: "「這是我的見證，這是我的詩歌」：救恩的確據來自基督的寶血和公義，而不是感覺。" },
    { id: "how-firm-foundation", pack: "hymns-b", n: 27, titleZh: "穩固根基", titleEn: "How Firm a Foundation", lyricist: "「K」氏（Rippon 詩集，1787）", composer: "FOUNDATION（美國民間）", year: "1787", theme: "聖經應許", meter: "11.11.11.11", key: "G / A 大調", tempo: "♩ = 88–100，穩如磐石", occasions: ["主日", "喪禮", "差遣"], blurb: "幾乎整首都是神對人所說的應許：我們所唱的，是神的話，而不是自己的勇氣。" },
    { id: "old-rugged-cross", pack: "hymns-b", n: 28, titleZh: "古舊十字架", titleEn: "The Old Rugged Cross", lyricist: "George Bennard 貝納德", composer: "Bennard, 1913", year: "1913", theme: "十架與跟隨", meter: "12.8.12.8 與副歌", key: "B♭ / A 大調", tempo: "♩ = 76–88，敘事見證", occasions: ["聖餐", "受難", "主日"], blurb: "二十世紀北美最多人傳唱的十架詩歌之一：寶貴的不是木頭，而是那掛在上面的主。" },
    { id: "all-creatures", pack: "hymns-b", n: 29, titleZh: "萬物頌讚真神", titleEn: "All Creatures of Our God and King / Laudato si'", lyricist: "亞西西的方濟；英譯 W. H. Draper", composer: "LASST UNS ERFREUEN（1623）", year: "約 1225／1919 英譯", theme: "創造頌讚", meter: "8.8.4.4.8.8 與阿利路亞", key: "D / E♭ 大調", tempo: "♩ = 96–108，開放而喜樂", occasions: ["主日", "宣召", "收成"], blurb: "太陽、風、水，甚至死亡，都被呼召來讚美創造主：這是讚美創造，而不是崇拜自然。" },
    { id: "guide-me", pack: "hymns-b", n: 30, titleZh: "求主引導", titleEn: "Guide Me, O Thou Great Jehovah / Arglwydd, arwain trwy’r anialwch", lyricist: "William Williams 威廉斯", composer: "CWM RHONDDA（John Hughes, 1905）", year: "1745／1905 曲", theme: "天路引導", meter: "8.7.8.7.8.7", key: "G / A♭ 大調", tempo: "♩ = 92–104，朝聖行進", occasions: ["主日", "差遣", "喪禮"], blurb: "一首來自威爾斯的曠野之歌：雲柱火柱、嗎哪、約旦河，把出埃及的故事唱成一生的天路。" }
  ]
};
