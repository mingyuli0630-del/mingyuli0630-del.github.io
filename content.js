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
      type: "講義",
      topic: "幾何",
      pages: 19,
      symbol: "△",
      date: "2026.12.20",
      description: "用 22 道例題比較底和高。從兩條分線分割面積，練到梯形裡的相似三角形、立體截切與面積最值。",
      tags: ["國三", "科學班", "幾何", "面積比"],
      page: "resources/triangle-area/",
      pdf: "resources/triangle-area/triangle-area-student.pdf",
      solution: ""
    },
    {
      "id": "circle",
      "title": "圓的性質",
      "level": "國三科學班",
      "type": "講義",
      "topic": "幾何",
      "pages": 32,
      "date": "2026.12.27",
      "description": "從時鐘夾角與弦心距出發，練習圓周角、切線、圓冪與圓錐截面。共 11 章，收錄 36 道武陵高中科學班選題，更新相切圓與弦的附圖，附公式速查表。",
      "tags": [
        "四點共圓",
        "公切線",
        "托勒密定理"
      ],
      "pdf": "resources/handouts/circle.pdf"
    },
    {
      "id": "congruence",
      "title": "全等與相似",
      "level": "國三科學班",
      "type": "講義",
      "topic": "幾何",
      "pages": 38,
      "date": "2026.12.20",
      "description": "比較旋轉、反射與摺疊前後的邊角關係。按題型並列 36 道武陵高中科學班選題，附年度索引與出題間隔。",
      "tags": [
        "全等判定",
        "相似比",
        "圖形變換"
      ],
      "pdf": "resources/handouts/congruence.pdf"
    },
    {
      "id": "primes",
      "title": "質數、整除與同餘",
      "level": "國三科學班",
      "type": "講義",
      "topic": "數論",
      "pages": 26,
      "date": "2026.12.18",
      "description": "從因數與互質出發，練習平方餘數、指數週期與聯立同餘。七個單元共 66 題。",
      "tags": [
        "質數",
        "同餘",
        "費馬小定理"
      ],
      "pdf": "resources/handouts/primes.pdf"
    },
    {
      "id": "vectors",
      "title": "空間與平面向量",
      "level": "高中",
      "type": "講義",
      "topic": "幾何",
      "pages": 73,
      "date": "2026.12.27",
      "description": "用內積與外積求角度、距離、面積和體積。收錄 110 至 115 學年度學測選題 31 題，附原卷圖示、公式與年度索引。",
      "tags": [
        "學測數學 A",
        "向量",
        "內積與外積"
      ],
      "pdf": "resources/handouts/vectors.pdf"
    },
    {
      "id": "quadratic-equations",
      "title": "一元二次方程式",
      "level": "國二",
      "type": "講義",
      "topic": "代數",
      "pages": 36,
      "date": "2026.12",
      "description": "從面積圖理解配方法，練習因式分解、公式解和應用問題。",
      "tags": [
        "配方法",
        "公式解",
        "因式分解"
      ],
      "pdf": "resources/handouts/quadratic-equations.pdf"
    },
    {
      "id": "pythagoras-cosine",
      "title": "從畢氏定理到餘弦定理",
      "level": "國三科學班",
      "type": "講義",
      "topic": "幾何",
      "pages": 13,
      "date": "2026.12",
      "description": "從直角三角形的邊長關係出發，推導餘弦定理並練習三角比。",
      "tags": [
        "畢氏定理",
        "餘弦定理",
        "三角比"
      ],
      "pdf": "resources/handouts/pythagoras-cosine.pdf"
    },
    {
      "id": "triangle-metrics",
      "title": "畢氏定理與三角形度量",
      "level": "國三科學班",
      "type": "講義",
      "topic": "幾何",
      "pages": 34,
      "date": "2026.12.27",
      "description": "對照不同年度的拼圖與正方形題，配合更新的三角形與長方體附圖，練習作高、求分線長與立體距離。並列武陵高中科學班 111 學年度第 1 題與改編題，練習判斷全等的充分條件。",
      "tags": [
        "三角形",
        "面積",
        "空間幾何"
      ],
      "pdf": "resources/handouts/triangle-metrics.pdf"
    },
    {
      "id": "counting",
      "title": "基本計數原理",
      "level": "國三科學班",
      "type": "講義",
      "topic": "計數",
      "pages": 17,
      "date": "2026.12",
      "description": "練習分類與分步計數，處理帶有限制條件的排列與整數問題。",
      "tags": [
        "加法原理",
        "乘法原理",
        "排列"
      ],
      "pdf": "resources/handouts/counting.pdf"
    },
    {
      "id": "coordinate-geometry",
      "title": "直線方程式與坐標解幾何",
      "level": "國三科學班",
      "type": "講義",
      "topic": "幾何",
      "pages": 26,
      "date": "2026.12",
      "description": "選擇坐標軸，利用斜率與直線方程式，把圖形條件轉成代數關係。",
      "tags": [
        "坐標",
        "座標",
        "斜率"
      ],
      "pdf": "resources/handouts/coordinate-geometry.pdf"
    },
    {
      "id": "quadratic-functions",
      "title": "二次函數",
      "level": "國三科學班",
      "type": "講義",
      "topic": "函數",
      "pages": 41,
      "date": "2026.12",
      "description": "從函數的定義與圖形開始，探索對稱軸、判別式與值域。",
      "tags": [
        "拋物線",
        "判別式",
        "最值"
      ],
      "pdf": "resources/handouts/quadratic-functions.pdf"
    },
    {
      "id": "exponents",
      "title": "從指數到不等式",
      "level": "高中",
      "type": "講義",
      "topic": "代數",
      "pages": 22,
      "date": "2026.12",
      "description": "從實數指數進入算幾不等式、最值與建模。學生講義末附自我核對用的答案索引。",
      "tags": [
        "根式",
        "平均數",
        "最值"
      ],
      "pdf": "resources/handouts/exponents.pdf"
    },
    {
      "id": "bayes",
      "title": "檢測陽性，真的等於確診嗎？",
      "level": "高中",
      "type": "學習單",
      "topic": "機率",
      "pages": 7,
      "date": "2026.12",
      "description": "從假設情境的人數表格推導貝氏定理，分辨先驗機率與條件機率。",
      "tags": [
        "貝氏定理",
        "條件機率"
      ],
      "pdf": "resources/handouts/bayes.pdf"
    },
    {
      "id": "waves",
      "title": "三角函數疊合與降噪耳機",
      "level": "高中",
      "type": "學習單",
      "topic": "函數",
      "pages": 2,
      "date": "2026.12",
      "description": "透過聲波與降噪耳機的四題題組，觀察三角函數圖形如何疊合。",
      "tags": [
        "三角函數",
        "聲波"
      ],
      "pdf": "resources/handouts/waves.pdf"
    },
    {
      "id": "space",
      "title": "空間中的直線與平面",
      "level": "高中",
      "type": "學習單",
      "topic": "幾何",
      "pages": 1,
      "date": "2026.12",
      "description": "以相機三腳架為情境，練習直線參數式與點到平面的距離。",
      "tags": [
        "空間向量",
        "參數式"
      ],
      "pdf": "resources/handouts/space.pdf"
    },
    {
      "id": "polynomial-quiz",
      "title": "乘法公式與多項式運算",
      "level": "國二",
      "type": "小考",
      "topic": "代數",
      "pages": 2,
      "date": "2026.12",
      "description": "45 分鐘單元小考，包含多項式運算、面積與除法餘式問題。",
      "tags": [
        "乘法公式",
        "多項式"
      ],
      "pdf": "resources/handouts/polynomial-quiz.pdf"
    },
    {
      "id": "roots-quiz",
      "title": "一元二次方程式求解",
      "level": "國二",
      "type": "小考",
      "topic": "代數",
      "pages": 2,
      "date": "2026.12",
      "description": "50 分鐘單元小考，從基本求解練到根與係數的關係。",
      "tags": [
        "一元二次方程式",
        "根與係數"
      ],
      "pdf": "resources/handouts/roots-quiz.pdf"
    },
    {
      "id": "factoring-review",
      "title": "因式分解與解一元二次方程式",
      "level": "國二",
      "type": "複習卷",
      "topic": "代數",
      "pages": 2,
      "date": "2026.12",
      "description": "45 分鐘練習卷，包含單選題、方程式求解與生活應用題。",
      "tags": [
        "因式分解",
        "方程式"
      ],
      "pdf": "resources/handouts/factoring-review.pdf"
    },
    {
      "id": "grade8-review-a",
      "title": "國二上學期第一次段考複習卷 A",
      "level": "國二",
      "type": "複習卷",
      "topic": "代數",
      "pages": 2,
      "date": "2026.12",
      "description": "練習乘法公式、多項式除法與整數條件推理。",
      "tags": [
        "段考",
        "多項式"
      ],
      "pdf": "resources/handouts/grade8-review-a.pdf"
    },
    {
      "id": "cosine-quiz",
      "title": "從畢氏定理到餘弦定理｜小考",
      "level": "國三科學班",
      "type": "小考",
      "topic": "幾何",
      "pages": 2,
      "date": "2026.12",
      "description": "40 分鐘幾何小考，從邊長計算到中線定理的證明。",
      "tags": [
        "畢氏定理",
        "中線定理"
      ],
      "pdf": "resources/handouts/cosine-quiz.pdf"
    },
    {
      "id": "counting-quiz",
      "title": "計數原理小考",
      "level": "國三科學班",
      "type": "小考",
      "topic": "計數",
      "pages": 2,
      "date": "2026.12",
      "description": "40 分鐘練習加法原理、乘法原理、取捨原理與限制排列。",
      "tags": [
        "排列",
        "取捨原理"
      ],
      "pdf": "resources/handouts/counting-quiz.pdf"
    },
    {
      "id": "divisors-quiz",
      "title": "數論中的計數原理",
      "level": "國三科學班",
      "type": "小考",
      "topic": "計數",
      "pages": 2,
      "date": "2026.12",
      "description": "40 分鐘小考，練習正因數、完全平方數與整除條件下的計數。",
      "tags": [
        "數論",
        "因數",
        "排列"
      ],
      "pdf": "resources/handouts/divisors-quiz.pdf"
    },
    {
      "id": "review-1",
      "title": "第一次複習考｜畢氏定理、平面幾何與空間距離",
      "level": "國三科學班",
      "type": "複習卷",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12.18",
      "description": "依原詳解重建 9 題並重擬選項，練習整數邊三角形、長方體表面最短路徑與摺痕問題。另附第一至五次複習考合輯。",
      "tags": [
        "空間距離",
        "摺紙",
        "45 題合輯"
      ],
      "pdf": "resources/handouts/review-1.pdf",
      "collection": {
        "pdf": "resources/handouts/all-review.pdf",
        "label": "下載 45 題合輯（20 頁）"
      }
    },
    {
      "id": "cosine-review",
      "title": "第二次複習考｜餘弦定理與計數原理",
      "level": "國三科學班",
      "type": "複習卷",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12.18",
      "description": "70 分鐘，共 9 題。用餘弦定理求線段長度，練習排列限制與同物分配。",
      "tags": [
        "幾何",
        "計數"
      ],
      "pdf": "resources/handouts/cosine-review.pdf"
    },
    {
      "id": "cosine-mock",
      "title": "餘弦定理與計數原理｜模擬試題",
      "level": "國三科學班",
      "type": "模擬考",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12",
      "description": "45 分鐘版，與第二次複習考主題相同，適合限時練習。",
      "tags": [
        "餘弦定理",
        "計數"
      ],
      "pdf": "resources/handouts/cosine-mock.pdf"
    },
    {
      "id": "review-3",
      "title": "第三次複習考｜畢氏、計數與直角坐標",
      "level": "國三科學班",
      "type": "複習卷",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12.18",
      "description": "45 分鐘，共 9 題。練習直線交點、取捨原理、斜邊上的高與絕對值方程式。",
      "tags": [
        "幾何",
        "計數",
        "坐標"
      ],
      "pdf": "resources/handouts/review-3.pdf"
    },
    {
      "id": "review-4",
      "title": "第四次複習考｜綜合應用",
      "level": "國三科學班",
      "type": "複習卷",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12.18",
      "description": "收錄原卷第一部分的 9 題，練習代數、計數、長方形摺紙與相似三角形的面積。",
      "tags": [
        "代數",
        "計數",
        "幾何"
      ],
      "pdf": "resources/handouts/review-4.pdf"
    },
    {
      "id": "review-5",
      "title": "第五次複習考｜代數、數論、計數與幾何",
      "level": "國三科學班",
      "type": "複習卷",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12.18",
      "description": "90 分鐘，共 9 題。練習多項式、整除條件、車廂排列與幾何推理。第六次複習考與本卷同題。",
      "tags": [
        "第六次複習考",
        "代數",
        "數論"
      ],
      "pdf": "resources/handouts/review-5.pdf"
    },
    {
      "id": "review-7",
      "title": "第七次複習考｜二次函數、平面與空間幾何、數論與計數",
      "level": "國三科學班",
      "type": "複習卷",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12.22",
      "description": "90 分鐘，共 3 題單選、6 題填充。練習二次函數的最大值與最小值、直線與平面的垂直關係、三角形面積比及正因數計數。",
      "tags": [
        "二次函數",
        "空間幾何",
        "外心",
        "正因數"
      ],
      "pdf": "resources/handouts/review-7.pdf"
    },
    {
      "id": "review-8",
      "title": "第八次複習考｜數與代數、圓與旋轉、機率與邏輯推理",
      "level": "國三科學班",
      "type": "複習卷",
      "topic": "綜合",
      "pages": 4,
      "date": "2026.12.26",
      "description": "90 分鐘，共 3 題單選、6 題填充。練習數位計數、圓周角、正六邊形翻滾的弧長與抽球機率。",
      "tags": [
        "不變量",
        "旋轉",
        "機率"
      ],
      "pdf": "resources/handouts/review-8.pdf"
    }
    // 新教材請加在這裡；前一筆的結尾需要逗號。
  ],
  articles: [
    {
      id: "rule-72",
      minutes: 4,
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
      minutes: 9,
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
      minutes: 9,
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
