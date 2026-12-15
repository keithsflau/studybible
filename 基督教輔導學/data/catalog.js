/**
 * 基督教輔導學 — 篇章目錄（首屏只載入此檔）
 * 各講正文見 data/*.js，按章懶載入。
 */
window.COUNSELING_CATALOG = {
  title: "基督教輔導學",
  titleEn: "Christian Counseling",
  lead:
    "這是一個學習以聖經關顧人的課程。我們以聖經為根基，以基督為中心，以地方教會為家。輔導是靈魂關顧和門徒栽培的延伸，它不能代替福音，不能代替教會，在有需要時也不能代替醫療和精神科的幫助。願你在學習中，也經歷那位「醫好傷心的人，裹好他們的傷處」的主。",
  verse: {
    zh: "弟兄們，我自己也深信你們是滿有良善，充足了諸般的知識，也能彼此勸戒。",
    ref: "羅馬書 15:14"
  },
  hero: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg/1280px-Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg",
    alt: "林布蘭《浪子回頭》",
    credit: "Rembrandt, Return of the Prodigal Son (public domain)"
  },
  stance:
    "我們相信聖經是神所默示、無誤而充足的話語，是信仰和生活最終的權威；人是按神的形象被造，卻因墮落而破碎；人得稱為義是因信基督，成聖則是聖靈在教會中的工作。輔導是為神的話和牧養服務的，它不是另一套救法。課程會公平地介紹聖經輔導（nouthetic）、福音派整合模式和牧養關顧，既尊重醫學和其他學問，也不把心理學當作福音。遇到危機、家暴、自殺念頭或精神疾病時，安全和轉介永遠優先。本網站是學習材料，並不是熱線，也不是診療室。",
  featuredId: "intro",
  groups: [
    { id: "foundations", title: "根基篇（五講）", titleEn: "Foundations" },
    { id: "topics", title: "常見課題（十三講）", titleEn: "Core Issues" },
    { id: "context", title: "處境、危機與練習", titleEn: "Context & Practicum" }
  ],
  chapters: [
    {
      id: "intro",
      no: "01",
      group: "foundations",
      title: "導論：甚麼是基督教輔導？",
      titleEn: "What Is Christian Counseling?",
      era: "陪伴人回到基督面前",
      blurb: "輔導怎樣與門徒栽培、智慧和聖靈的工作連在一起？它與一般的治療文化有何不同？也分辨日常的牧養談話、正式輔導、危機處理和轉介。",
      keywords: "輔導 靈魂關顧 門徒 智慧 聖靈 治療文化 牧養談話 轉介 界限",
      tone: "linear-gradient(135deg,#1b2436,#3d5a4c)"
    },
    {
      id: "theology",
      no: "02",
      group: "foundations",
      title: "聖經神學基礎",
      titleEn: "Biblical Theology of Soul Care",
      era: "人、基督、聖靈、教會、盼望",
      blurb: "人是按神的形象被造，卻因墮落而受罪和苦難所困；基督和聖靈怎樣更新人？教會和將來的盼望又怎樣扶持受苦的人？我們從詩篇、箴言、羅馬書、加拉太書和雅各書一同學習。",
      keywords: "人論 上帝形象 墮落 罪 身體 基督 聖靈 教會 盼望 詩篇 箴言 羅馬書",
      tone: "linear-gradient(135deg,#1e3a4c,#3d6b4f)"
    },
    {
      id: "schools",
      no: "03",
      group: "foundations",
      title: "歷史與學派",
      titleEn: "History & Schools",
      era: "從靈魂醫治到現代心理學",
      blurb: "從初期教會、清教徒，到亞當斯的聖經輔導、整合模式和福音派牧養輔導。我們看看各家的長處和需要留意的地方。",
      keywords: "亞當斯 nouthetic 鮑力生 整合派 牧養輔導 清教徒 心理學 學派",
      tone: "linear-gradient(135deg,#3f2a1a,#8a5a2b)"
    },
    {
      id: "ethics",
      no: "04",
      group: "foundations",
      title: "輔導倫理與界限",
      titleEn: "Ethics & Boundaries",
      era: "保密、能力與轉介",
      blurb: "保密和它的限度、雙重關係、性方面的界線、記錄和能力範圍。甚麼時候為了保護生命，必須打破保密？",
      keywords: "倫理 保密 雙重關係 性界線 紀錄 能力 轉介 強制舉報",
      tone: "linear-gradient(135deg,#1b2436,#4a5568)"
    },
    {
      id: "process",
      no: "05",
      group: "foundations",
      title: "輔導過程",
      titleEn: "The Counseling Process",
      era: "從建立關係到結束",
      blurb: "由聆聽開始，到從屬靈、關係、身體和處境幾方面理解問題，訂立目標、給予功課，直至好好結束。這不是一套萬能的程序，而是一段同行的路。",
      keywords: "過程 聆聽 概念化 目標 作業 結束 關係 屬靈 身體 處境",
      tone: "linear-gradient(135deg,#14532d,#0f766e)"
    },
    {
      id: "guilt",
      no: "06",
      group: "topics",
      title: "罪咎與羞恥",
      titleEn: "Guilt & Shame",
      era: "真實的罪與受傷的臉",
      blurb: "怎樣分辨真實的罪疚、虛假的罪疚和羞恥？十字架既除去我們的罪，也遮蓋我們的羞辱。也談到華人面子文化中的牧養提醒。",
      keywords: "罪咎 羞恥 面子 認罪 稱義 羅馬書 詩篇51",
      tone: "linear-gradient(135deg,#3f1d12,#8a5a2b)"
    },
    {
      id: "anxiety",
      no: "07",
      group: "topics",
      title: "焦慮與恐懼",
      titleEn: "Anxiety & Fear",
      era: "把憂慮交託，也承認身體",
      blurb: "詩篇和登山寶訓怎樣回應我們的懼怕？怎樣分辨一般的焦慮、驚恐和需要醫療評估的情況？信心並不是假裝不害怕。",
      keywords: "焦慮 恐懼 擔心 詩篇 腓立比書 恐慌 驚恐發作",
      tone: "linear-gradient(135deg,#1e3a4c,#4a7c9b)"
    },
    {
      id: "depression",
      no: "08",
      group: "topics",
      title: "抑鬱與絕望",
      titleEn: "Depression & Despair",
      era: "哀歌不是沒有信心",
      blurb: "詩篇四十二篇、約伯和以利亞都經歷過深深的低谷。怎樣陪伴走在黑夜中的人？何時需要轉介精神科？請不要把抑鬱看作信心不足。",
      keywords: "抑鬱 憂鬱 絕望 哀歌 約伯 以利亞 轉介 精神科",
      tone: "linear-gradient(135deg,#1b2436,#3f2a1a)"
    },
    {
      id: "anger",
      no: "09",
      group: "topics",
      title: "憤怒與饒恕",
      titleEn: "Anger & Forgiveness",
      era: "義怒、罪怒與十字架的赦免",
      blurb: "從以弗所書四章、馬太福音十八章和約瑟的故事學習。饒恕不是否認傷害，也不等於立刻恢復信任；在家暴的處境中，更不可誤用「你要饒恕」。",
      keywords: "憤怒 饒恕 義怒 復和 信任 家暴 以弗所書",
      tone: "linear-gradient(135deg,#4c1d12,#b45309)"
    },
    {
      id: "premarital",
      no: "10",
      group: "topics",
      title: "婚前輔導",
      titleEn: "Premarital Counseling",
      era: "走進盟約之前的誠實預備",
      blurb: "婚前輔導不是婚禮籌備。陪伴準夫婦在神面前省察信仰與同負一軛、原生家庭與姻親界線、金錢債務、婚前聖潔與衝突習慣，並辨識何時應建議暫緩婚期。",
      keywords: "婚前輔導 拍拖 戀愛 盟約 同負一軛 姻親 聘禮 理財 界線 婚禮",
      tone: "linear-gradient(135deg,#3f2a1a,#7c2d52)"
    },
    {
      id: "marriage",
      no: "11",
      group: "topics",
      title: "婚姻與衝突",
      titleEn: "Marriage & Conflict",
      era: "在神面前所立的盟約",
      blurb: "從創世記二章、以弗所書五章和彼得前書三章認識婚姻。怎樣在衝突中陪伴夫婦聆聽和悔改？怎樣分辨一般爭執與虐待？",
      keywords: "婚姻 衝突 盟約 夫妻 弗5 家暴 分居",
      tone: "linear-gradient(135deg,#4c1d3a,#7c2d52)"
    },
    {
      id: "divorce",
      no: "12",
      group: "topics",
      title: "離婚與再婚",
      titleEn: "Divorce & Remarriage",
      era: "盟約破裂中的真理、保護與醫治",
      blurb: "借鏡陳若愚主編《離婚與再婚：基督徒的觀點》中先知、君王、祭司三個角度：細讀聖經盟約與例外條款、認識香港法例與教會治理的分際、陪伴離異者走過劇痛期與復建期並保護孩子，以及審慎牧養再婚與重組家庭。",
      keywords: "離婚 再婚 陳若愚 先知 君王 祭司 休妻 分居 劇痛期 復建期 單親 繼親 重組家庭 撫養 太19 林前7",
      tone: "linear-gradient(135deg,#3b1f2a,#4a5568)"
    },
    {
      id: "family-counseling",
      no: "13",
      group: "topics",
      title: "家庭輔導",
      titleEn: "Family Counseling",
      era: "陪伴一家人在主面前同行",
      blurb: "怎樣約見一家人同席會談而不變成批鬥？何時為了安全必須分開見面？牧養姻親同住、手足偏心與比較、長期照顧患病長輩的疲乏，以及家族傷痕中的復和。",
      keywords: "家庭輔導 同席會談 姻親 婆媳 手足 偏心 照顧者 長者 復和 家暴",
      tone: "linear-gradient(135deg,#1e3a4c,#3f2a1a)"
    },
    {
      id: "family",
      no: "14",
      group: "topics",
      title: "父母與子女／家庭系統",
      titleEn: "Parents, Children & Family",
      era: "孝敬與管教，在主裡的家",
      blurb: "從以弗所書六章、申命記六章和箴言學習。華人重視家庭和孝道，福音怎樣光照這些價值？輔導時看見整個家庭，也看見每一個人。",
      keywords: "家庭 父母 子女 孝道 管教 系統 尊榮",
      tone: "linear-gradient(135deg,#14532d,#3f2a1a)"
    },
    {
      id: "grief",
      no: "15",
      group: "topics",
      title: "喪親與苦難神義",
      titleEn: "Grief & Theodicy",
      era: "陪伴哀哭，不急著解釋",
      blurb: "從約伯記、詩篇和羅馬書八章學習陪伴哀傷的人。苦難的問題值得認真思想，但在靈堂裡，陪伴比解釋更重要。有盼望，並不等於不可以哀傷。",
      keywords: "喪親 苦難 神義 約伯 哀傷 盼望 復活",
      tone: "linear-gradient(135deg,#1b2436,#5b4a2e)"
    },
    {
      id: "addiction",
      no: "16",
      group: "topics",
      title: "成癮",
      titleEn: "Addiction",
      era: "偶像、習慣與身體",
      blurb: "酒精、賭博、色情、手機和工作都可以成為捆綁。我們要準確地看待罪與疾病兩方面；教會的挽回和專業的戒癮服務可以同時進行。",
      keywords: "成癮 偶像 賭博 色情 酒精 習慣 戒癮",
      tone: "linear-gradient(135deg,#3f1d12,#7c2d12)"
    },
    {
      id: "sexuality",
      no: "17",
      group: "topics",
      title: "性與單身／純潔",
      titleEn: "Sexuality & Singleness",
      era: "身體是殿，不是商品",
      blurb: "從創世記一至二章、馬太福音十九章和哥林多前書六至七章學習。單身並不次等。談到慾望、色情和婚前的界線；牧養既要持守聖潔，也要滿有溫柔。",
      keywords: "性 單身 純潔 色情 林前6 身體 慾望",
      tone: "linear-gradient(135deg,#3b1f2a,#7c2d12)"
    },
    {
      id: "church-harm",
      no: "18",
      group: "topics",
      title: "教會傷害與權柄誤用",
      titleEn: "Church Hurt & Misused Authority",
      era: "醫治傷口，也守護真理",
      blurb: "在教會裡受傷，往往特別痛。輔導陪伴受傷的人，也幫助犯錯的人回轉；教會紀律則是治理的程序。兩者可以同時進行，彼此配合。",
      keywords: "教會傷害 權柄 屬靈濫用 紀律 挽回 太18",
      tone: "linear-gradient(135deg,#4c0519,#9a3412)"
    },
    {
      id: "crisis",
      no: "19",
      group: "context",
      title: "危機處理教學",
      titleEn: "Crisis: Principles & Referral",
      era: "安全永遠是第一步",
      blurb: "面對自殺念頭、家暴和性侵犯時的原則、轉介方法，以及千萬不要做的事。本講是學習材料，不是緊急服務。",
      keywords: "危機 自殺 家暴 性侵犯 轉介 報案 安全 熱線",
      tone: "linear-gradient(135deg,#4c0519,#7f1d1d)"
    },
    {
      id: "chinese",
      no: "20",
      group: "context",
      title: "華人教會處境",
      titleEn: "The Chinese Church Context",
      era: "面子、家庭與我們的屬靈用語",
      blurb: "面子、要講好見證的壓力、把精神病當作鬼附、把抑鬱看作信心不足、家庭至上。我們要明白文化，也要讓聖經光照文化。",
      keywords: "華人 面子 見證 鬼附 家庭主義 孝道 香港 堂會",
      tone: "linear-gradient(135deg,#3f2a1a,#0f766e)"
    },
    {
      id: "reading",
      no: "21",
      group: "context",
      title: "金句與閱讀",
      titleEn: "Scripture & Reading List",
      era: "先讀經，再讀書",
      blurb: "輔導中常用的經文索引，以及推介閱讀：亞當斯、鮑力生、區普、韋約翰等；對某些作者則需要小心分辨。",
      keywords: "金句 閱讀 亞當斯 鮑力生 區普 韋約翰 克拉布 陳若愚 書單",
      tone: "linear-gradient(135deg,#1e293b,#8a5a2b)"
    },
    {
      id: "practicum",
      no: "22",
      group: "context",
      title: "反思與練習",
      titleEn: "Practicum & Seminar Questions",
      era: "給輔導小組和神學生",
      blurb: "按各講設計的討論題、角色扮演的原則和綜合個案。目的是練習分辨和同理，而不是把別人的傷痛當作表演。",
      keywords: "實習 討論 神學生 小組 個案 反思",
      tone: "linear-gradient(135deg,#14532d,#1e3a4c)"
    }
  ]
};
