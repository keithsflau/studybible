/**
 * 聖禮課程 — 輕量目錄（首屏只載入此檔）
 * 各章正文見 data/intro.js … data/liturgy.js，按章懶載入。
 */
window.SACRAMENTS_CATALOG = {
  title: "聖禮",
  titleEn: "Sacraments & Ordinances",
  lead:
    "洗禮和聖餐是主耶穌親自吩咐教會遵守的。這一課從聖經出發，認識這兩個禮的意義、教會歷代的理解和牧養上的實踐。福音派弟兄姊妹當中，有人視聖禮為堅固信心的蒙恩管道，也有人視之為主所命令的紀念與宣告；我們會把兩種看法並列，讓你按聖經自己查考。",
  verse: {
    zh: "所以，你們要去，使萬民作我的門徒，奉父、子、聖靈的名給他們施洗。凡我所吩咐你們的，都教訓他們遵守，我就常與你們同在，直到世界的末了。",
    ref: "馬太福音 28:19–20"
  },
  hero: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/The-Last-Supper-Restored-Da-Vinci_32x16.jpg/1280px-The-Last-Supper-Restored-Da-Vinci_32x16.jpg",
    alt: "達文西《最後的晚餐》",
    credit: "Leonardo da Vinci, The Last Supper (public domain)"
  },
  stance:
    "聖經是神所默示、無誤的話語，是一切爭議最終的裁判；基督在十字架上一次永遠的獻祭是救恩的中心；人得救本乎恩，也因著信，不在乎任何儀式。更正教一般承認兩個聖禮：洗禮與聖餐（Baptism and the Lord’s Supper）。婚禮、按立、嬰孩奉獻等是寶貴的教會禮儀，但不與主親自設立的兩個聖禮同等。",
  chapters: [
    {
      id: "intro",
      no: "01",
      title: "導論：甚麼是聖禮？",
      titleEn: "What Is a Sacrament?",
      era: "記號、應許與看得見的道",
      blurb:
        "聖禮、聖禮命令、蒙恩管道三個名稱各自想強調甚麼？記號與它所指向的屬靈事實有甚麼關係？聖禮又怎樣與講道同行？本章也介紹福音派兩種主要的聖禮觀。",
      keywords: "聖禮 sacramentum ordinance 蒙恩管道 可見的道 visible Word 記號 應許 信心 兩大聖禮",
      tone: "linear-gradient(135deg,#1b2436,#6b3a2a)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Good_shepherd_01b_close.jpg/800px-Good_shepherd_01b_close.jpg"
    },
    {
      id: "biblical",
      no: "02",
      title: "聖經神學",
      titleEn: "Biblical Theology of the Signs",
      era: "從預表到基督的設立",
      blurb:
        "割禮、逾越節、挪亞的洪水、過紅海、嗎哪和磐石，這些舊約的事件怎樣預表基督？主耶穌怎樣設立洗禮和聖餐，使徒時代的教會又怎樣遵行？",
      keywords: "割禮 逾越節 預表 嗎哪 磐石 馬太28 林前10 林前11 使徒行傳",
      tone: "linear-gradient(135deg,#1e3a4c,#3d6b4f)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Open_book_nae_02.jpg/800px-Open_book_nae_02.jpg"
    },
    {
      id: "history",
      no: "03",
      title: "歷史巡禮",
      titleEn: "A Historical Pilgrimage",
      era: "早期教會至當代福音派",
      blurb:
        "從早期教父、奧古斯丁和中世紀教會，到宗教改革時期的爭論，再到清教徒、浸信會和衛斯理，一路看教會怎樣理解聖禮，也看看今天教會面對的挑戰。",
      keywords: "奧古斯丁 中世紀 七聖事 宗教改革 路德 加爾文 慈運理 清教徒 衛斯理",
      tone: "linear-gradient(135deg,#3f2a1a,#8a5a2b)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Scriptorium-monk-2.jpg/800px-Scriptorium-monk-2.jpg"
    },
    {
      id: "baptism",
      no: "04",
      title: "洗禮專章",
      titleEn: "Holy Baptism",
      era: "歸入基督的死與復活",
      blurb:
        "洗禮的意義是甚麼？應該浸水還是點水？只為信主的人施洗，還是也為信徒的孩子施洗？本章把相關經文和兩方的理據都擺出來，也談到奉三一神的名施洗、重洗和會籍等問題。",
      keywords: "洗禮 浸禮 嬰兒洗 信而受洗 羅馬書6 歌羅西書2 彼得前書3 太28 重洗",
      tone: "linear-gradient(135deg,#12344d,#2b6cb0)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Piero_della_Francesca_002.jpg/800px-Piero_della_Francesca_002.jpg"
    },
    {
      id: "supper",
      no: "05",
      title: "聖餐專章",
      titleEn: "The Lord’s Supper",
      era: "記念、相交、盼望",
      blurb:
        "主怎樣設立聖餐？聖餐叫我們回望十字架、此刻與主相交、又仰望將來的筵席。本章也談到餅和杯、守聖餐的次數、林前十一章的自省、兒童領餐，以及誰可以領餐的問題。",
      keywords: "聖餐 主餐 擘餅 eucharist 林前11 配得 省察 屬靈同在 變質說",
      tone: "linear-gradient(135deg,#4c1d12,#b45309)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Juan_de_Juanes_002.jpg/800px-Juan_de_Juanes_002.jpg"
    },
    {
      id: "compare",
      no: "06",
      title: "比較神學",
      titleEn: "Comparative Sacramental Theology",
      era: "天主教、東正教與更正教各家",
      blurb:
        "天主教、東正教、信義宗、改革宗、浸信會和五旬宗，各自怎樣理解聖禮？本章盡量公平地陳述各家看法，再按聖經加以分辨。",
      keywords: "七聖事 東正教 信義宗 改革宗 浸信 五旬宗 變質 同質 記念",
      tone: "linear-gradient(135deg,#1e293b,#4a5568)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Lucas_Cranach_d.%C3%84._-_Martin_Luther%2C_1528_%28Veste_Coburg%29.jpg/640px-Lucas_Cranach_d.%C3%84._-_Martin_Luther%2C_1528_%28Veste_Coburg%29.jpg"
    },
    {
      id: "pastoral",
      no: "07",
      title: "牧養與執行",
      titleEn: "Pastoral Administration",
      era: "怎樣主持、怎樣設界限",
      blurb:
        "怎樣主持洗禮和聖餐？怎樣裝備執事同工？對未信主或未受洗的朋友，該怎樣既溫和邀請、又持守界限？本章也解答一些常見的疑問，並談到其他教會禮儀。",
      keywords: "主持 執事 圍欄 未受洗 嬰兒奉獻 堅振 婚姻 按立 抹油 洗腳",
      tone: "linear-gradient(135deg,#14532d,#0f766e)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/John_Bunyan.jpg/640px-John_Bunyan.jpg"
    },
    {
      id: "liturgy",
      no: "08",
      title: "禮文與金句",
      titleEn: "Liturgical Outlines & Memory Verses",
      era: "可在教會使用的禮文大綱",
      blurb:
        "精選與洗禮、聖餐有關的經文，並附上簡單的洗禮、聖餐和嬰孩奉獻禮文大綱，各教會可按自己的情況修改使用。",
      keywords: "禮文 金句 洗禮詞 聖餐詞 阿們 奉獻禮 記念詞",
      tone: "linear-gradient(135deg,#3b1f2a,#7c2d12)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Long_Room_Interior%2C_Trinity_College_Dublin%2C_Ireland_-_Diliff.jpg/1280px-Long_Room_Interior%2C_Trinity_College_Dublin%2C_Ireland_-_Diliff.jpg"
    }
  ]
};
