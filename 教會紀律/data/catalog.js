/**
 * 教會紀律 — 篇章目錄（首屏只載入此檔）
 * 各課正文見 data/*.js，按章懶載入。
 */
window.DISCIPLINE_CATALOG = {
  title: "教會紀律",
  titleEn: "Church Discipline",
  lead:
    "這份手冊寫給福音派地方教會的長老、同工和會友。教會紀律的目的，是按聖經挽回跌倒的弟兄姊妹，保護羊群，使教會的見證清潔，叫基督的名得著榮耀。它不是為了羞辱人，也不是對罪視而不見。",
  verse: {
    zh: "弟兄們，若有人偶然被過犯所勝，你們屬靈的人就當用溫柔的心把他挽回過來；又當自己小心，恐怕也被引誘。",
    ref: "加拉太書 6:1"
  },
  aims: [
    { no: "01", title: "挽回弟兄", body: "目標是得回那位弟兄姊妹，而不是把他趕走。公開處理是最後的一步。" },
    { no: "02", title: "保護羊群", body: "「一點麵酵能使全團都發起來。」紀律也是為了保護軟弱的、受傷害的和初信的弟兄姊妹。" },
    { no: "03", title: "榮耀基督", body: "教會是基督的身體和新婦。教會活出聖潔，是把榮耀歸給作頭的基督。" },
    { no: "04", title: "保守見證", body: "會籍和主餐表明誰屬於主的子民。紀律使這個見證不致落空。" }
  ],
  featuredId: "process",
  chapters: [
    {
      id: "intro",
      no: "01",
      title: "導論：為甚麼要有教會紀律？",
      titleEn: "Why Discipline Exists",
      blurb: "真正的愛不會對罪視而不見；聖潔與福音是同行的。基督是教會的頭，聖經是最終的準則，長老負責牧養，會眾一同承擔。",
      tone: "linear-gradient(135deg,#1b2436,#3f2a1a)",
      keywords: "愛 放任 聖潔 福音 權柄 基督是頭 身體 地方教會 長老 會友"
    },
    {
      id: "scripture",
      no: "02",
      title: "聖經基礎",
      titleEn: "Biblical Foundations",
      blurb: "逐段講解馬太福音十八章、哥林多前書五章、加拉太書六章、帖撒羅尼迦後書三章、提多書三章、提摩太前書五章、希伯來書十二章和雅各書五章，作為一切程序的根基。",
      tone: "linear-gradient(135deg,#3f1d12,#8a5a2b)",
      keywords: "馬太 哥林多 加拉太 帖撒羅尼迦 提多 提摩太 希伯來 雅各 經文"
    },
    {
      id: "purpose",
      no: "03",
      title: "紀律的目的與精神",
      titleEn: "Aims & Spirit",
      blurb: "挽回、警戒、保護和榮耀神。既要避免律法主義，也要避免縱容；溫柔與勇氣缺一不可。",
      tone: "linear-gradient(135deg,#14532d,#3f2a1a)",
      keywords: "目的 挽回 警戒 保護 榮耀 律法主義 縱容 溫柔"
    },
    {
      id: "process",
      no: "04",
      title: "步驟與程序",
      titleEn: "Steps & Process",
      blurb: "先私下勸勉，再帶一兩個人同去，然後告訴教會；若仍不聽，就看他像外邦人和稅吏。本章也談到記錄、見證、保密、時限和會友大會。",
      tone: "linear-gradient(135deg,#1e3a4c,#4a7c9b)",
      keywords: "步驟 私下 見證 長老團 會友大會 紀錄 保密 投票 太18"
    },
    {
      id: "scope",
      no: "05",
      title: "範圍與分類",
      titleEn: "Scope & Cases",
      blurb: "私人之間的得罪、公開的罪、離棄真道、分裂教會、懶惰、婚姻不忠、金錢問題和網上的言行。哪些情況還未到紀律的地步，哪些必須立刻處理？",
      tone: "linear-gradient(135deg,#4c1d12,#b45309)",
      keywords: "範圍 分類 私人 公開 異端 分裂 怠惰 婚姻 金錢 網絡"
    },
    {
      id: "membership",
      no: "06",
      title: "聖餐與會籍",
      titleEn: "The Table & Membership",
      blurb: "暫停領餐、除名和恢復會籍。會籍應由重生受浸的信徒組成；主的晚餐是恩典的記號，也是聖潔的界限。",
      tone: "linear-gradient(135deg,#3f2a1a,#7c2d12)",
      keywords: "聖餐 主餐 會籍 受浸 洗禮 除名 復籍 停止領餐 聖禮"
    },
    {
      id: "special",
      no: "07",
      title: "特殊個案",
      titleEn: "Hard Cases",
      blurb: "遇到家暴或性侵犯，首先要保護受害者並報警。本章也談到長老被指控、涉及未成年人、精神病患和成癮，以及已經離開教會的人。",
      tone: "linear-gradient(135deg,#4c0519,#9a3412)",
      keywords: "家暴 性侵 報案 受害者 長老指控 未成年 精神病 成癮 離開"
    },
    {
      id: "restore",
      no: "08",
      title: "挽回與復和",
      titleEn: "Restoration",
      blurb: "怎樣分辨真實的悔改？復和應當怎樣一步一步進行？怎樣重新接納，又怎樣牧養雙方？哥林多後書二章提醒我們要赦免、安慰，並向他顯出堅定不移的愛心。",
      tone: "linear-gradient(135deg,#14532d,#0f766e)",
      keywords: "挽回 復和 悔改 接納 林後 赦免 安慰 牧養雙方"
    },
    {
      id: "faq",
      no: "09",
      title: "常見問題",
      titleEn: "Q&A on Common Errors",
      blurb: "把閒話當作紀律、在群組中審判人、只處分沒有地位的人、人情大過聖經、藉紀律報復，或者因怕事而不敢執行，結果令教會腐敗。",
      tone: "linear-gradient(135deg,#1b2436,#5b4a2e)",
      keywords: "問答 閒話 群組 偏心 人情 報復 縱容 腐敗"
    },
    {
      id: "templates",
      no: "10",
      title: "表格與清單",
      titleEn: "Outlines & Checklists",
      blurb: "勸勉記錄大綱、會議程序清單和經文索引。這些只是教學用的範本，請不要在此填寫真實姓名或敏感的個人資料。",
      tone: "linear-gradient(135deg,#0c1222,#3f2a1a)",
      keywords: "表格 清單 紀錄 會議 經文索引 模板 程序"
    }
  ]
};
