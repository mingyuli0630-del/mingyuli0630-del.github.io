/*
 * 李明諭個人網站｜公開作品資料
 * 新增教材：複製 materials 中的一組 { ... }，填寫欄位並上傳對應 PDF。
 * 新增文章：複製 articles 中的一組 { ... }。
 * 所有 file、page 路徑皆以網站根目錄為基準，大小寫必須一致。
 * tags 使用陣列，categories 可用 junior / senior / advanced。
 * 未提供的連結請填空字串 ""，不要填入不存在的 PDF。
 */
window.siteContent = {
  materials: [
    {
      id: "triangle-area",
      title: "三角形面積與面積比",
      level: "國三科學班",
      categories: ["junior", "advanced"],
      type: "幾何專題講義",
      topic: "幾何",
      pages: 18,
      symbol: "△",
      date: "2026.09",
      description: "從三角形面積基本公式出發，整理作高、海龍公式、內點切割、等高、等底、全等、相似，並延伸至平面與空間的綜合問題。",
      tags: ["國三", "科學班", "幾何", "面積比"],
      page: "resources/triangle-area/",
      pdf: "resources/triangle-area/triangle-area-student.pdf",
      solution: ""
    }
    // 新教材請加在這裡；前一筆的結尾需要逗號。
  ],
  articles: [
    {
      id: "rule-72",
      guide: [
        "先算一次：若每年固定成長 8%，用 72 ÷ 8 可估計約 9 年翻倍。",
        "再檢查：1.08 的 9 次方約為 2。改用其他成長率時，估計值和實際值會差多少？"
      ],
      number: "001",
      title: "財富加速器：資產翻倍的「72 法則」",
      category: "生活數學 · 複利 · 近似估算",
      date: "2026.10",
      description: "如果一筆資產以固定報酬率成長，大約多久能翻倍？從單利與複利的差異出發，認識 72 法則如何快速估算翻倍時間，並了解它的數學推導、近似誤差與使用限制。",
      tags: ["數學科普", "72 法則", "複利", "理財數學"],
      pdf: "articles/72_rule_final.pdf"
    },
    {
      id: "HSR",
      guide: [
        "先用 3 元和 5 元硬幣湊出 8、9、10 元。從這三個金額各加 3 元，可以推出哪些金額也湊得出來？",
        "再看高鐵座位：5 個人可以分成 2 人和 3 人兩組。車上的空位還要滿足什麼條件，朋友才有機會坐在一起？"
      ],
      number: "002",
      title: "硬幣問題，如何讓高鐵上的朋友坐得更近？",
      category: "生活中的數論 · 幣值問題 · 高鐵座位",
      date: "2026.11",
      description: "從 3 元與 5 元硬幣的組合，認識 Frobenius 幣值問題與非負整數解；再將相同的數學想法應用到高鐵 2＋3 座位分組，理解數學模型的原理與現實限制。",
      tags: ["數學科普", "數論", "Frobenius 幣值問題", "高鐵", "整數組合"],
      pdf: "articles/HSR_coin_first_article.pdf"
    },
    {
      id: "career",
      number: "003",
      kind: "教育職涯",
      title: "數學教師職涯參考：七種教學工作的收入、時間與入職門檻",
      category: "教育職涯 · 數學教師",
      date: "2026.12",
      description: "學校兼課每週 16 節，家教每週 16 小時，兩份工作該怎麼比？從公私立學校、補習班到家教，比較七種數學教學工作的待遇試算、聘任條件與日常負擔。",
      tags: ["教師職涯", "薪資", "正式教師", "代理教師", "兼課", "補習班", "家教"],
      page: "career.html",
      pdf: "articles/math-teaching-careers.pdf"
    }
    // 新文章請加在這裡；前一筆的結尾需要逗號。
  ]
};
