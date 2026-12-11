/* 練習題庫擴充（2026.12 第二批）：Part 5 共 80 題、Part 6 共 6 篇、Part 7 共 10 組，一般難度。
   放在 listen4.js 後面載入，不會改到既有題目和模考卷的編號。 */
(function () {
  const add5 = (skill, stem, opts, ans, expl, t, oz, w) => { P5.push([skill, stem, opts, ans, expl]); ZH5.push([t, oz, w || []]); };

  /* ---------- Part 5：不定詞／動名詞／分詞 ---------- */
  add5("verbal", "The company hopes ------- its sales by 20 percent next year.", ["to increase", "increasing", "increase", "increased"], 0, "hope to V＝希望做某事。", "公司希望明年銷售額增加兩成。", ["增加（不定詞）", "增加（動名詞）", "增加（原形）", "增加（過去式）"], []);
  add5("verbal", "Ms. Abe enjoys ------- with clients from different countries.", ["working", "to work", "work", "worked"], 0, "enjoy 後面接動名詞：enjoy V-ing。", "阿部女士喜歡和不同國家的客戶合作。", ["工作（動名詞）", "工作（不定詞）", "工作（原形）", "工作（過去式）"], []);
  add5("verbal", "The report ------- by the consultant will be discussed tomorrow.", ["prepared", "preparing", "prepares", "to prepare"], 0, "報告是「被準備」的，用過去分詞 prepared 修飾 report；主要動詞是 will be discussed。", "顧問準備的報告明天會討論。", ["被準備的（過去分詞）", "準備中", "準備（第三人稱）", "將準備"], [["consultant", "顧問"]]);
  add5("verbal", "We would appreciate ------- your feedback by Friday.", ["receiving", "to receive", "receive", "received"], 0, "appreciate 後面接動名詞：appreciate V-ing。", "如果能在週五前收到您的意見，我們會很感謝。", ["收到（動名詞）", "收到（不定詞）", "收到（原形）", "收到（過去式）"], [["feedback", "意見回饋"]]);
  add5("verbal", "The manager asked Mr. Cho ------- the presentation slides.", ["to revise", "revising", "revise", "revised"], 0, "ask 人 to V＝要求某人做某事。", "經理要求趙先生修改簡報投影片。", ["修改（不定詞）", "修改（動名詞）", "修改（原形）", "修改（過去式）"], []);
  add5("verbal", "Employees ------- overtime must get approval from their supervisor.", ["working", "work", "worked", "to be worked"], 0, "主要動詞是 must get，空格修飾 Employees；員工主動加班，用現在分詞 working。", "加班的員工必須取得主管核准。", ["工作中的（現在分詞）", "工作（原形）", "工作（過去式）", "（錯誤用法）"], [["overtime", "加班"], ["supervisor", "主管"]]);
  add5("verbal", "Ms. Wu stopped ------- the report to answer the phone.", ["writing", "to writing", "write", "written"], 0, "stop V-ing＝停止正在做的事；這裡停下寫報告去接電話。", "吳女士停下手邊的報告去接電話。", ["寫（動名詞）", "（錯誤用法）", "寫（原形）", "寫（過去分詞）"], []);
  add5("verbal", "The museum offers free guided tours ------- visitors learn about local history.", ["to help", "helped", "helps", "having helped"], 0, "不定詞 to help 表示目的：為了幫助訪客。", "博物館提供免費導覽，幫助訪客了解在地歷史。", ["為了幫助", "幫助了", "幫助（第三人稱）", "已經幫助"], [["guided tour", "導覽"]]);
  add5("verbal", "The ------- number of applicants surprised the hiring team.", ["growing", "grown", "grow", "grows"], 0, "修飾名詞 number，「持續增加中的」用現在分詞 growing。", "應徵人數不斷增加，讓招募團隊很意外。", ["增加中的", "長大的", "成長（原形）", "成長（第三人稱）"], []);
  add5("verbal", "Mr. Lopez is responsible for ------- new staff members.", ["training", "train", "trained", "to train"], 0, "介系詞 for 後面接動名詞 training。", "Lopez 先生負責訓練新員工。", ["訓練（動名詞）", "訓練（原形）", "訓練（過去式）", "訓練（不定詞）"], []);

  /* ---------- Part 5：詞性 ---------- */
  add5("pos", "The ------- of the new factory will create 300 jobs.", ["construction", "construct", "constructive", "constructed"], 0, "冠詞 the 後面要接名詞 construction。", "新工廠的興建將創造三百個工作機會。", ["建造 (n.)", "建造 (v.)", "建設性的 (adj.)", "建造了"], []);
  add5("pos", "Please read the instructions ------- before using the machine.", ["carefully", "careful", "care", "carefulness"], 0, "修飾動詞 read 用副詞 carefully。", "使用機器前請仔細閱讀說明。", ["仔細地 (adv.)", "仔細的 (adj.)", "照顧 (n./v.)", "細心 (n.)"], []);
  add5("pos", "Our customer service team is known for its quick and ------- responses.", ["helpful", "help", "helpfully", "helper"], 0, "and 連接兩個形容詞 quick 和 helpful，一起修飾 responses。", "我們的客服團隊以回覆迅速又有幫助聞名。", ["有幫助的 (adj.)", "幫助 (n./v.)", "有幫助地 (adv.)", "幫手 (n.)"], []);
  add5("pos", "The company made a ------- decision to close two stores.", ["difficult", "difficulty", "difficultly", "difficulties"], 0, "冠詞 a 和名詞 decision 之間要用形容詞 difficult。", "公司做出了關閉兩家店的艱難決定。", ["困難的 (adj.)", "困難 (n.)", "（沒有這個字）", "困難（複數 n.）"], []);
  add5("pos", "The training was ------- useful for new employees.", ["extremely", "extreme", "extremity", "extremes"], 0, "修飾形容詞 useful 用副詞 extremely。", "這次訓練對新員工非常有用。", ["非常地 (adv.)", "極端的 (adj.)", "末端 (n.)", "極端（複數 n.）"], []);
  add5("pos", "We need to find a ------- to the storage problem.", ["solution", "solve", "solvable", "solved"], 0, "冠詞 a 後面接名詞 solution；find a solution to＝找到解決辦法。", "我們需要找出倉儲問題的解決辦法。", ["解決辦法 (n.)", "解決 (v.)", "可解決的 (adj.)", "解決了"], [["storage", "倉儲"]]);
  add5("pos", "The new software is ------- with most operating systems.", ["compatible", "compatibility", "compatibly", "compete"], 0, "be 動詞後面接形容詞；be compatible with＝與……相容。", "新軟體和大部分作業系統相容。", ["相容的 (adj.)", "相容性 (n.)", "相容地 (adv.)", "競爭 (v.)"], [["operating system", "作業系統"]]);
  add5("pos", "Ms. Kim was praised for her ------- leadership during the crisis.", ["strong", "strongly", "strength", "strengthen"], 0, "所有格 her 和名詞 leadership 之間用形容詞 strong。", "金女士因危機期間的強力領導而受到讚揚。", ["強的 (adj.)", "強烈地 (adv.)", "力量 (n.)", "加強 (v.)"], [["crisis", "危機"]]);
  add5("pos", "Prices at the new supermarket are ------- lower than at other stores.", ["noticeably", "noticeable", "notice", "noticing"], 0, "修飾比較級 lower 用副詞 noticeably。", "新超市的價格明顯比其他店低。", ["明顯地 (adv.)", "明顯的 (adj.)", "注意 (n./v.)", "注意到"], []);
  add5("pos", "The ------- for the job must have at least five years of experience.", ["applicant", "apply", "applicable", "applied"], 0, "冠詞 the 後面接名詞，而且是會「有經驗」的人，用 applicant。", "這份工作的應徵者必須有至少五年經驗。", ["應徵者 (n.)", "申請 (v.)", "適用的 (adj.)", "申請了"], []);

  /* ---------- Part 5：時態、語態、一致 ---------- */
  add5("tense", "Mr. Davis ------- for the company since 2015.", ["has worked", "works", "is working", "worked"], 0, "since + 過去時間點，到現在仍持續，用現在完成式。", "Davis 先生從 2015 年起就在這家公司工作。", ["一直工作", "工作（現在式）", "正在工作", "工作了（過去式）"], []);
  add5("tense", "The shipment ------- yesterday afternoon.", ["arrived", "has arrived", "arrives", "will arrive"], 0, "yesterday afternoon 是明確的過去時間，用過去式 arrived。", "貨物昨天下午送到了。", ["到了（過去式）", "已經到了", "到（現在式）", "將會到"], []);
  add5("tense", "By the end of this year, we ------- three new branches.", ["will have opened", "have opened", "opened", "open"], 0, "By the end of this year（未來時間點）之前完成，用未來完成式。", "到今年年底，我們將已經開了三家新分店。", ["將已開設", "已經開設", "開設了", "開設（現在式）"], []);
  add5("tense", "Ms. Park usually ------- the office at 6 P.M.", ["leaves", "is leaving", "left", "has left"], 0, "usually 表示習慣，用現在簡單式 leaves。", "朴女士通常晚上六點離開辦公室。", ["離開（現在式）", "正在離開", "離開了", "已經離開"], []);
  add5("tense", "While I ------- the report, the computer suddenly shut down.", ["was writing", "wrote", "am writing", "have written"], 0, "過去正在進行的動作被另一件事打斷，用過去進行式 was writing。", "我正在寫報告時，電腦突然當機了。", ["正在寫（過去進行式）", "寫了", "正在寫（現在進行式）", "已經寫"], []);
  add5("voice", "The new policy ------- to all staff next Monday.", ["will be explained", "will explain", "explains", "explaining"], 0, "政策是「被說明」的，next Monday 是未來，用 will be explained。", "新政策將在下週一向全體員工說明。", ["將被說明", "將說明（主動）", "說明（第三人稱）", "說明中"], []);
  add5("voice", "The museum ------- in 1890 by a local businessman.", ["was founded", "founded", "has founded", "founding"], 0, "博物館是「被創立」的，in 1890 是過去，用過去式被動。", "這座博物館由一位當地商人在 1890 年創立。", ["被創立", "創立（主動）", "已創立（主動）", "創立中"], []);
  add5("voice", "All orders ------- within two business days.", ["are processed", "process", "processing", "have processed"], 0, "訂單是「被處理」的，用被動 are processed。", "所有訂單都會在兩個工作天內處理。", ["被處理", "處理（主動）", "處理中", "已處理（主動）"], []);
  add5("agree", "Each of the rooms ------- a private bathroom.", ["has", "have", "having", "are having"], 0, "Each of + 複數名詞，主詞是 Each（單數），動詞用 has。", "每間房間都有私人浴室。", ["有（單數）", "有（複數）", "有（分詞）", "正在有（複數）"], []);
  add5("agree", "The manager, along with her assistants, ------- attending the trade show.", ["is", "are", "were", "have been"], 0, "along with... 是插入語，主詞是 The manager（單數），用 is。", "經理和她的助理們都會參加商展。", ["是（單數）", "是（複數）", "是（複數過去式）", "已經是（複數）"], []);
  add5("agree", "There ------- several reasons for the delay.", ["are", "is", "was", "has been"], 0, "There be 句型的動詞跟後面的名詞一致；several reasons 是複數，用 are。", "延誤有幾個原因。", ["有（複數）", "有（單數）", "有（單數過去式）", "已經有（單數）"], []);

  /* ---------- Part 5：介系詞、連接詞 ---------- */
  add5("prep", "The conference will take place ------- June 10 to June 12.", ["from", "between", "since", "at"], 0, "from A to B＝從 A 到 B。between 要搭配 and。", "會議將在 6 月 10 日到 12 日舉行。", ["從", "在……之間（搭配 and）", "自從", "在（時間點）"], []);
  add5("prep", "The keys are kept ------- the drawer of the front desk.", ["in", "on", "at", "into"], 0, "在抽屜「裡面」用 in。", "鑰匙放在櫃檯的抽屜裡。", ["在……裡", "在……上", "在（位置點）", "進入（動作）"], []);
  add5("prep", "Mr. Yang has been working here ------- three years.", ["for", "since", "during", "within"], 0, "for + 一段時間。since 後面接時間點。", "楊先生在這裡工作三年了。", ["（持續）……之久", "自從", "在……期間", "在……之內"], []);
  add5("prep", "Ms. Torres will be traveling ------- the end of the month.", ["until", "by", "since", "among"], 0, "until＝一直到某時；出差會持續到月底。", "Torres 女士會出差到月底。", ["直到", "在……之前（期限）", "自從", "在……之中"], []);
  add5("prep", "The new bridge was built ------- the river.", ["across", "through", "among", "along"], 0, "橋「橫跨」河流用 across。", "新橋橫跨河上。", ["橫跨", "穿過", "在……之中", "沿著"], []);
  add5("prep", "------- his busy schedule, Mr. Ito attended the event.", ["Despite", "Although", "Because", "Unless"], 0, "後面是名詞片語 his busy schedule，語意相反，用介系詞 Despite。", "儘管行程忙碌，伊藤先生仍出席了活動。", ["儘管（介系詞）", "雖然（連接詞）", "因為（連接詞）", "除非"], []);
  add5("conj", "The store will close early today ------- the holiday.", ["because of", "because", "although", "so"], 0, "後面是名詞 the holiday，用介系詞片語 because of。because 要接子句。", "因為假日，店今天會提早關門。", ["因為（接名詞）", "因為（接子句）", "雖然", "所以"], []);
  add5("conj", "Please call me ------- you arrive at the airport.", ["as soon as", "so that", "even though", "in case of"], 0, "as soon as＝一……就。", "你一到機場就打給我。", ["一……就", "以便", "即使", "以防（接名詞）"], []);
  add5("conj", "The project was successful, ------- it went over budget.", ["although", "because", "so", "unless"], 0, "成功但超支，語意相反，用 although。", "雖然超出預算，這個專案還是很成功。", ["雖然", "因為", "所以", "除非"], []);
  add5("conj", "------- you need help, please contact the front desk.", ["If", "Unless", "Whether", "Although"], 0, "如果需要幫忙就聯絡櫃檯，用 If。", "如果需要協助，請聯絡櫃檯。", ["如果", "除非", "是否", "雖然"], []);
  add5("conj", "The meeting was postponed ------- the manager was sick.", ["because", "because of", "despite", "so"], 0, "後面是子句 the manager was sick，要用連接詞 because。", "因為經理生病，會議延期了。", ["因為（接子句）", "因為（接名詞）", "儘管", "所以"], []);

  /* ---------- Part 5：代名詞、關係詞、比較 ---------- */
  add5("pron", "Mr. Klein prepared the budget report by ------- .", ["himself", "him", "his", "he"], 0, "by oneself＝自己一個人，用反身代名詞 himself。", "Klein 先生自己一個人準備了預算報告。", ["他自己", "他（受格）", "他的", "他（主格）"], []);
  add5("pron", "The clients said that ------- were satisfied with the service.", ["they", "them", "their", "themselves"], 0, "that 子句需要主詞，用主格 they。", "客戶說他們對服務很滿意。", ["他們（主格）", "他們（受格）", "他們的", "他們自己"], []);
  add5("pron", "This laptop is mine, and that one is ------- .", ["yours", "your", "you", "yourself"], 0, "所有格代名詞 yours＝你的那台，可以單獨使用。", "這台筆電是我的，那台是你的。", ["你的（所有格代名詞）", "你的（要接名詞）", "你", "你自己"], []);
  add5("pron", "Neither of the two proposals ------- accepted by the board.", ["was", "were", "are", "have been"], 0, "Neither of + 複數名詞，在正式用法中當單數，動詞用 was。", "兩份提案都沒有被董事會接受。", ["被（單數過去式）", "被（複數過去式）", "是（複數）", "已經（複數）"], []);
  add5("rel", "The woman ------- is sitting at the front desk is our new receptionist.", ["who", "which", "whose", "whom"], 0, "先行詞是人，在子句中當主詞，用 who。", "坐在櫃檯的那位女士是我們的新接待員。", ["（指人，主格）", "（指物）", "……的", "（指人，受格）"], [["receptionist", "接待員"]]);
  add5("rel", "The laptop ------- I bought last month has already broken.", ["that", "who", "whose", "what"], 0, "先行詞是物，在子句中當受詞，用 that 或 which。", "我上個月買的筆電已經壞了。", ["（指物）", "（指人）", "……的", "……的東西"], []);
  add5("rel", "Please tell me ------- you need for the presentation.", ["what", "which", "that", "who"], 0, "what＝所……的東西，本身就包含先行詞，當 need 的受詞。", "請告訴我你簡報需要什麼。", ["……的東西", "哪一個", "（需要先行詞）", "誰"], []);
  add5("rel", "Friday is the day ------- the new manager will start.", ["when", "where", "which", "who"], 0, "先行詞是時間 day，子句結構完整，用關係副詞 when。", "週五是新經理到任的日子。", ["在那時", "在那裡", "（需當主詞或受詞）", "（指人）"], []);
  add5("comp", "This printer is ------- than the one in my office.", ["faster", "fastest", "more fast", "fast"], 0, "than 前面用比較級；fast 的比較級是 faster。", "這台印表機比我辦公室那台快。", ["比較快", "最快", "（錯誤形式）", "快"], []);
  add5("comp", "Ms. Lee is the ------- experienced member of our team.", ["most", "more", "much", "many"], 0, "the + 最高級 most experienced。", "李女士是我們團隊最有經驗的成員。", ["最", "比較", "很多（不可數）", "很多（可數）"], []);
  add5("comp", "The new office is twice as ------- as the old one.", ["large", "larger", "largest", "largely"], 0, "倍數 + as 原級 as：twice as large as。", "新辦公室是舊的兩倍大。", ["大（原級）", "比較大", "最大", "大部分地"], []);
  add5("comp", "Sales this month were ------- higher than expected.", ["much", "very", "many", "more"], 0, "修飾比較級 higher 用 much。very 不能修飾比較級。", "這個月的業績比預期高很多。", ["很多（修飾比較級）", "非常（不能修飾比較級）", "很多（可數）", "更多"], []);

  /* ---------- Part 5：商務字彙 ---------- */
  add5("vocab", "Please ------- your order number when you contact customer service.", ["provide", "prevent", "produce", "promote"], 0, "provide your order number＝提供訂單號碼。", "聯絡客服時，請提供您的訂單號碼。", ["提供", "防止", "生產", "促銷；升職"], []);
  add5("vocab", "The CEO will ------- the new product at the press conference.", ["announce", "pronounce", "denounce", "renounce"], 0, "announce＝宣布、發表。", "執行長將在記者會上發表新產品。", ["宣布", "發音", "譴責", "放棄"], [["press conference", "記者會"]]);
  add5("vocab", "The hotel is ------- located near the train station.", ["conveniently", "comfortably", "carefully", "currently"], 0, "be conveniently located＝地點方便。", "這家飯店位在火車站附近，交通方便。", ["方便地", "舒適地", "小心地", "目前"], []);
  add5("vocab", "Employees must ------- the safety rules at all times.", ["follow", "obey to", "agree", "attend"], 0, "follow the rules＝遵守規定。obey 不加 to；agree 要加 with；attend 是參加。", "員工必須隨時遵守安全規定。", ["遵守", "（錯誤搭配）", "同意", "參加"], []);
  add5("vocab", "Our ------- sales have increased by 15 percent this year.", ["overall", "overdue", "overseas", "overtime"], 0, "overall sales＝整體銷售額。", "我們今年的整體銷售額成長了 15%。", ["整體的", "逾期的", "海外的", "加班的"], []);
  add5("vocab", "The bank charges a small ------- for international transfers.", ["fee", "fare", "fine", "fund"], 0, "銀行收的手續費用 fee。fare 是車資，fine 是罰款。", "銀行對國際匯款收取少量手續費。", ["手續費", "車資", "罰款", "基金"], [["transfer", "匯款"]]);
  add5("vocab", "We will ------- you as soon as the item is back in stock.", ["notify", "notice", "note", "notate"], 0, "notify 人＝通知某人。notice 是注意到。", "商品一補貨我們就會通知您。", ["通知", "注意到", "記下", "標記"], [["in stock", "有庫存"]]);
  add5("vocab", "The company is looking for a ------- manager with strong communication skills.", ["qualified", "quantified", "quoted", "quiet"], 0, "a qualified manager＝符合資格的經理。", "公司在找一位溝通能力強、符合資格的經理。", ["符合資格的", "量化的", "被引用的", "安靜的"], []);
  add5("vocab", "Please keep the ------- for your records.", ["receipt", "recipe", "reception", "recipient"], 0, "keep the receipt＝保留收據。recipe 是食譜。", "請保留收據以備查。", ["收據", "食譜", "接待", "收件人"], [["for your records", "存查"]]);
  add5("vocab", "The construction work caused a short ------- in the water supply.", ["interruption", "introduction", "instruction", "inspection"], 0, "an interruption in the water supply＝供水中斷。", "施工造成短暫停水。", ["中斷", "介紹", "指示", "檢查"], []);
  add5("vocab", "The ------- for the job closes on Friday.", ["application period", "application form", "applicant list", "apply date"], 0, "受理申請的「期間」結束用 application period closes。", "這份工作的申請期限週五截止。", ["申請期間", "申請表", "應徵者名單", "（錯誤搭配）"], []);
  add5("vocab", "Mr. Brown will ------- the team while the manager is away.", ["supervise", "supply", "suppose", "suggest"], 0, "supervise the team＝管理團隊。", "經理不在時，由 Brown 先生管理團隊。", ["管理", "供應", "假定", "建議"], []);
  add5("vocab", "The concert tickets are ------- online and at the box office.", ["available", "affordable", "accountable", "acceptable"], 0, "be available＝可以取得／買得到。", "演唱會門票可在網路上和售票處購買。", ["可取得的", "負擔得起的", "應負責的", "可接受的"], [["box office", "售票處"]]);
  add5("vocab", "The project was completed ahead of ------- .", ["schedule", "time table", "calendar", "agenda"], 0, "ahead of schedule＝比預定提早，固定說法。", "這個專案提前完成。", ["進度", "（錯誤搭配）", "日曆", "議程"], []);
  add5("vocab", "We need to ------- the cost of shipping before we set the price.", ["calculate", "calibrate", "celebrate", "circulate"], 0, "calculate the cost＝計算成本。", "定價前我們要先計算運費。", ["計算", "校準", "慶祝", "流通"], []);
  add5("vocab", "The restaurant is ------- for its fresh seafood.", ["known", "knew", "knowing", "know"], 0, "be known for＝以……聞名。", "這家餐廳以新鮮海鮮聞名。", ["聞名的", "知道（過去式）", "知道中", "知道（原形）"], []);
  add5("vocab", "Please ------- the meeting room after you use it.", ["tidy up", "tidy on", "make up", "set off"], 0, "tidy up＝整理乾淨。make up 是化妝或彌補，set off 是出發。", "會議室用完後請整理乾淨。", ["整理乾淨", "（錯誤搭配）", "彌補；化妝", "出發"], []);
  add5("vocab", "The company plans to ------- 50 new workers this year.", ["hire", "fire", "higher", "hold"], 0, "hire workers＝雇用員工。fire 是開除。", "公司打算今年雇用五十名新員工。", ["雇用", "開除", "更高的", "持有"], []);
  add5("vocab", "Our sales team ------- its target for the third quarter.", ["exceeded", "excepted", "exceled", "excused"], 0, "exceed the target＝超越目標。", "我們的業務團隊超越了第三季目標。", ["超越", "排除", "（拼字錯誤）", "原諒"], [["target", "目標"]]);
  add5("vocab", "The flight was delayed due to ------- weather.", ["severe", "several", "serve", "secure"], 0, "severe weather＝惡劣天氣。several 是幾個。", "班機因惡劣天氣延誤。", ["惡劣的", "幾個", "服務", "安全的"], []);
  add5("vocab", "Please make a ------- of all the items you need.", ["list", "lift", "link", "line"], 0, "make a list＝列清單。", "請把你需要的東西列成清單。", ["清單", "電梯；舉起", "連結", "線；隊伍"], []);
  add5("vocab", "The store offers a full ------- if you are not satisfied.", ["refund", "reward", "repair", "review"], 0, "a full refund＝全額退款。", "如果不滿意，店家提供全額退款。", ["退款", "獎勵", "修理", "評論"], []);
  add5("vocab", "The new manager has made several ------- to the work schedule.", ["changes", "chances", "charges", "channels"], 0, "make changes to＝對……做出改變。", "新經理對工作班表做了幾項改變。", ["改變", "機會", "費用", "頻道"], []);
  add5("vocab", "All employees must ------- the training before using the equipment.", ["complete", "compete", "compute", "comply"], 0, "complete the training＝完成訓練。comply 要接 with。", "所有員工在使用設備前都必須完成訓練。", ["完成", "競爭", "計算", "遵守（接 with）"], []);
  add5("vocab", "The company's profits ------- sharply last quarter.", ["rose", "raised", "arose", "risen"], 0, "rise 是不及物動詞，過去式 rose。raise 是及物，要接受詞。", "公司上一季獲利大幅上升。", ["上升（過去式）", "提高（及物）", "出現", "上升（過去分詞）"], [["sharply", "大幅地"]]);
  add5("vocab", "Visitors must ------- at the reception desk.", ["register", "regret", "regard", "remind"], 0, "register＝登記。", "訪客必須在接待處登記。", ["登記", "後悔", "看待", "提醒"], []);
  add5("vocab", "Please ------- me know if you have any questions.", ["let", "make", "have", "get"], 0, "let me know＝告訴我，固定說法。", "如果有任何問題請告訴我。", ["讓", "使", "讓（使役）", "得到"], []);
  add5("vocab", "The training session will ------- about two hours.", ["last", "least", "late", "lost"], 0, "last＝持續（一段時間）。", "訓練課程大約持續兩小時。", ["持續", "最少", "晚的", "遺失的"], []);
  add5("vocab", "We are ------- to announce the opening of our new store.", ["pleased", "pleasing", "pleasant", "please"], 0, "be pleased to V＝很高興做某事。", "我們很高興宣布新店開幕。", ["高興的", "令人愉快的（分詞）", "宜人的", "請"], []);
  add5("vocab", "Please ------- the form and return it to the front desk.", ["fill out", "fill up", "full out", "fill on"], 0, "fill out a form＝填寫表格。fill up 是裝滿。", "請填寫表格並交回櫃檯。", ["填寫", "裝滿", "（錯誤用法）", "（錯誤用法）"], []);
  add5("vocab", "The meeting has been ------- to next Thursday.", ["moved", "removed", "mounted", "measured"], 0, "be moved to＝改到（某時間）。", "會議改到下週四了。", ["移到", "移除", "安裝", "測量"], []);
  add5("vocab", "The company provides ------- training for all new employees.", ["free", "freely", "freedom", "freed"], 0, "名詞 training 前面用形容詞 free（免費的）。", "公司為所有新員工提供免費訓練。", ["免費的", "自由地", "自由 (n.)", "被釋放的"], []);
  add5("vocab", "Please turn ------- your phones during the performance.", ["off", "out", "over", "of"], 0, "turn off＝關掉。", "演出期間請關掉手機。", ["關掉", "（turn out 結果是）", "翻轉", "（錯誤用法）"], []);

  /* ---------- Part 6 ---------- */
  P6.push({ title: "E-mail", head: "To: Kevin Ng\nFrom: Sunrise Travel\nSubject: Your trip to Kyoto",
    text: "Dear Mr. Ng,\n\nThank you for booking your trip to Kyoto with Sunrise Travel. Your flight [1] Taipei at 9:15 A.M. on April 2. Please arrive at the airport at least two hours before departure. [2] Your hotel, the Garden Inn, is located near Kyoto Station, so it is easy to reach by train. We have also [3] a half-day walking tour on April 3, as you requested. If you need to make any changes, please contact us [4] March 25.\n\nSunrise Travel",
    qs: [
      ["tense", ["leaves", "left", "has left", "leaving"], 0, "已排定的班機時刻用現在簡單式表示未來，用 leaves。"],
      ["context", ["Your e-ticket is attached to this e-mail.", "Kyoto is famous for its temples.", "Our office is closed on Sundays.", "Many travelers prefer to go in autumn."], 0, "前句講搭機須知，接著說電子機票附在信中，最連貫。"],
      ["vocab", ["arranged", "argued", "arrived", "agreed"], 0, "have arranged a tour＝已經安排了一個導覽行程。"],
      ["prep", ["by", "until", "since", "during"], 0, "by March 25＝最晚在 3 月 25 日之前（期限）。"]
    ] });
  ZH6.push({ t: "吳先生您好：\n\n感謝您透過 Sunrise 旅行社預訂京都之旅。您的班機將在 4 月 2 日上午 9:15 從台北出發。請至少在起飛前兩小時抵達機場。您的電子機票附在這封信中。您住的 Garden Inn 飯店在京都車站附近，搭火車很方便。我們也依照您的要求，安排了 4 月 3 日的半日步行導覽。如需更改任何行程，請在 3 月 25 日前與我們聯絡。\n\nSunrise 旅行社",
    w: [["departure", "出發；起飛"], ["e-ticket", "電子機票"], ["arrange", "安排"], ["walking tour", "步行導覽"]],
    q: [[["出發（現在式）", "出發了", "已出發", "出發中"]],
      [["您的電子機票附在這封信中。", "京都以寺廟聞名。", "我們辦公室週日休息。", "很多旅客喜歡秋天去。"], ["✓ 前句講搭機，接著說機票在哪裡，最自然。", "✗ 京都特色和行程通知無關。", "✗ 辦公室休息日和這段無關。", "✗ 旅遊季節偏好和這封確認信無關。"]],
      [["安排", "爭論", "抵達", "同意"]], [["最晚在……之前", "直到", "自從", "在……期間"]]] });

  P6.push({ title: "Notice", head: "Riverside Apartments — Recycling Update",
    text: "Starting May 1, Riverside Apartments will begin collecting food waste separately. Each apartment will receive a small green container [1] kitchen use. Residents should empty these containers into the large green bins [2] next to the main entrance. [3] Collected food waste will be turned into compost for the community garden. We thank all residents for [4] us reduce the amount of garbage we produce.",
    qs: [
      ["prep", ["for", "with", "by", "at"], 0, "a container for kitchen use＝廚房用的容器，for 表用途。"],
      ["verbal", ["located", "locating", "locate", "location"], 0, "大垃圾桶「被放在」門口旁，用過去分詞 located 修飾 bins。"],
      ["context", ["The bins will be emptied every Tuesday and Friday.", "The building was painted last year.", "Pets are not allowed in the lobby.", "Rent must be paid by the fifth of each month."], 0, "前句說要倒進大桶子，接著說大桶子何時清運，最連貫。"],
      ["verbal", ["helping", "help", "helped", "to help"], 0, "介系詞 for 後面接動名詞 helping。"]
    ] });
  ZH6.push({ t: "從 5 月 1 日起，Riverside 公寓將開始分開收集廚餘。每戶會收到一個廚房用的綠色小桶。住戶應把小桶裡的廚餘倒進大門旁的綠色大桶。大桶每週二、週五清運。收集的廚餘會做成堆肥，供社區菜園使用。感謝所有住戶幫助我們減少垃圾量。",
    w: [["food waste", "廚餘"], ["container", "容器"], ["compost", "堆肥"], ["reduce", "減少"]],
    q: [[["為了（用途）", "和", "由", "在"]], [["位於（過去分詞）", "定位中", "找到位置", "地點 (n.)"]],
      [["大桶每週二、週五清運。", "大樓去年粉刷過。", "大廳禁止寵物進入。", "房租須在每月五號前繳交。"], ["✓ 前句說倒進大桶，接著說大桶何時清運，最連貫。", "✗ 粉刷和廚餘回收無關。", "✗ 寵物規定和廚餘回收無關。", "✗ 繳房租和廚餘回收無關。"]],
      [["幫助（動名詞）", "幫助（原形）", "幫助（過去式）", "幫助（不定詞）"]]] });

  P6.push({ title: "Letter", head: "Dear Valued Customer,",
    text: "We are writing to inform you that Metro Electric will raise its prices by 5 percent [1] July 1. This is the first price increase in four years. The change is [2] to cover the rising cost of fuel and equipment. [3] To help you save money, we offer free home energy checks. Our experts can show you simple ways to use less electricity. To schedule a visit, please call 555-0142 or visit our Web site. We appreciate your [4] business.\n\nMetro Electric Customer Service",
    qs: [
      ["prep", ["starting", "started", "starts", "to start"], 0, "starting July 1＝從 7 月 1 日起，固定用法。"],
      ["vocab", ["necessary", "necessity", "necessarily", "need"], 0, "be 動詞 is 後面接形容詞 necessary。"],
      ["context", ["We understand that higher bills can be difficult for many families.", "Our company was founded in 1950.", "Electricity is produced in many different ways.", "Our office has moved to Main Street."], 0, "前面說漲價，這句表示理解家庭負擔，再帶出下一句的省錢服務，最連貫。"],
      ["vocab", ["continued", "continuous", "continuing", "continue"], 0, "your continued business＝您一直以來的支持，書信常用。"]
    ] });
  ZH6.push({ t: "親愛的顧客您好：\n\n我們寫信通知您，Metro 電力從 7 月 1 日起將調漲電價 5%。這是四年來第一次漲價。為了因應燃料和設備成本上升，這項調整是必要的。我們了解電費變高對許多家庭來說可能是負擔。為了幫您省錢，我們提供免費的居家用電檢查，專家可以教您一些簡單的省電方法。要預約到府服務，請撥 555-0142 或上我們的網站。感謝您一直以來的支持。\n\nMetro 電力客服部",
    w: [["inform", "通知"], ["fuel", "燃料"], ["energy check", "用電檢查"], ["schedule", "預約"]],
    q: [[["從……起", "開始了", "開始（第三人稱）", "開始（不定詞）"]], [["必要的 (adj.)", "必需品 (n.)", "必然地 (adv.)", "需要 (n./v.)"]],
      [["我們了解電費變高對許多家庭來說可能是負擔。", "我們公司成立於 1950 年。", "電力有很多種產生方式。", "我們辦公室搬到 Main 街了。"], ["✓ 漲價後先表示理解，再引出省錢服務，最自然。", "✗ 公司歷史和漲價通知無關。", "✗ 發電方式是一般知識，離題。", "✗ 搬家和這封信無關。"]],
      [["持續的（continued business＝持續的支持）", "連續不斷的", "持續中", "繼續 (v.)"]]] });

  P6.push({ title: "E-mail", head: "To: All Staff\nFrom: Laura Chen, Office Manager\nSubject: New coffee machine",
    text: "Hi everyone,\n\nI'm happy to let you know that a new coffee machine has been [1] in the second-floor kitchen. It makes espresso, cappuccino, and hot chocolate. [2] Please read the instructions posted next to the machine before using it for the first time. To keep the machine in good condition, remember to empty the drip tray [3] you finish. If the machine stops working, please do not try to fix it [4]. Instead, contact me and I will call the repair service.\n\nLaura",
    qs: [
      ["voice", ["installed", "installing", "install", "installation"], 0, "has been + 過去分詞，咖啡機「被安裝」。"],
      ["context", ["Coffee pods and cups are stored in the cabinet above it.", "Our company has over two hundred employees.", "Many people prefer tea in the afternoon.", "The kitchen was cleaned last weekend."], 0, "前句介紹咖啡機功能，接著說膠囊和杯子放哪裡，最連貫。"],
      ["conj", ["after", "before", "until", "unless"], 0, "用完「之後」倒掉集水盤，用 after。"],
      ["pron", ["yourself", "your", "yours", "you"], 0, "do not try to fix it yourself＝不要自己修，反身代名詞表示「親自」。"]
    ] });
  ZH6.push({ t: "大家好：\n\n很高興通知大家，二樓茶水間裝了一台新咖啡機，可以做濃縮咖啡、卡布奇諾和熱可可。咖啡膠囊和杯子放在機器上方的櫃子裡。第一次使用前，請先看貼在機器旁的說明。為了讓機器保持良好狀態，用完後記得倒掉集水盤。如果機器壞了，請不要自己修，聯絡我，我會叫維修人員。\n\nLaura",
    w: [["install", "安裝"], ["drip tray", "集水盤"], ["in good condition", "狀況良好"], ["repair service", "維修服務"]],
    q: [[["被安裝（過去分詞）", "安裝中", "安裝（原形）", "安裝 (n.)"]],
      [["咖啡膠囊和杯子放在機器上方的櫃子裡。", "我們公司有兩百多名員工。", "很多人下午比較喜歡喝茶。", "茶水間上週末打掃過。"], ["✓ 介紹完功能，接著說用品放哪裡，最自然。", "✗ 員工人數和咖啡機無關。", "✗ 喝茶偏好和咖啡機使用無關。", "✗ 打掃時間和這段說明無關。"]],
      [["在……之後", "在……之前", "直到", "除非"]], [["你自己", "你的", "你的（所有格代名詞）", "你"]]] });

  P6.push({ title: "Article", head: "City Library Launches Mobile App",
    text: "The Hillsdale City Library has launched a mobile app that allows members to borrow e-books and audiobooks [1] their phones. The app also lets users renew books, reserve study rooms, and check upcoming events. \"Many of our members told us they wanted an easier way to use our services,\" said head librarian Tom Reyes. [2] Since its launch last week, the app has been downloaded more than 3,000 times. Library members can download it for free [3] entering their library card number. Members who need help with the app can attend a short workshop [4] every Saturday morning.",
    qs: [
      ["prep", ["on", "in", "at", "by"], 0, "在手機「上」借書用 on their phones。"],
      ["context", ["The app was designed with their suggestions in mind.", "The library building is over a century old.", "Reading is a popular hobby in the city.", "Some members still prefer printed books."], 0, "前句說會員想要更方便的方式，這句說 App 是依他們的建議設計，最連貫。"],
      ["prep", ["by", "with", "for", "of"], 0, "by + V-ing＝藉由做某事。"],
      ["verbal", ["held", "holding", "hold", "holds"], 0, "工作坊是「被舉辦」的，用過去分詞 held 修飾 workshop。"]
    ] });
  ZH6.push({ t: "Hillsdale 市立圖書館推出了一款手機 App，讓會員可以用手機借電子書和有聲書。這款 App 也能讓使用者續借、預約研討室，並查看近期活動。「很多會員告訴我們，他們想要更方便的方式使用我們的服務，」館長 Tom Reyes 說。這款 App 就是依照他們的建議設計的。上週推出以來，下載次數已經超過三千次。圖書館會員輸入借書證號碼就能免費下載。需要協助的會員，可以參加每週六上午舉辦的簡短工作坊。",
    w: [["launch", "推出"], ["audiobook", "有聲書"], ["renew", "續借"], ["with ... in mind", "考慮到……"]],
    q: [[["在……上", "在……裡", "在（位置點）", "藉由"]],
      [["這款 App 就是依照他們的建議設計的。", "圖書館建築已有一百多年歷史。", "閱讀是這座城市很受歡迎的嗜好。", "有些會員還是比較喜歡紙本書。"], ["✓ 前句說會員想要更方便的方式，這句接著說 App 依建議設計，最連貫。", "✗ 建築歷史和 App 無關。", "✗ 閱讀風氣是一般敘述，離題。", "✗ 紙本偏好和前後文都接不上。"]],
      [["藉由", "和", "為了", "……的"]], [["被舉辦的（過去分詞）", "舉辦中", "舉辦（原形）", "舉辦（第三人稱）"]]] });

  P6.push({ title: "Memo", head: "To: All Sales Staff\nFrom: Daniel Kim, Sales Director\nSubject: Quarterly results",
    text: "I am pleased to report that our team exceeded its sales target for the third quarter. Total sales reached $2.4 million, [1] is 12 percent higher than last year. This success was largely due to our new online store, which [2] in July. [3] To celebrate, we will hold a team dinner at Harbor Grill on Friday, October 18. Please let my assistant know by October 11 [4] you will be able to attend.",
    qs: [
      ["rel", ["which", "that", "what", "who"], 0, "逗號後的非限定關係子句，指前面整句的金額，用 which。that 不能接在逗號後。"],
      ["tense", ["opened", "opens", "has opened", "will open"], 0, "in July 是過去的時間，用過去式 opened。"],
      ["context", ["I would like to thank everyone for their hard work.", "Our office will be closed for repairs next week.", "The fourth quarter usually ends in December.", "Harbor Grill is known for its seafood."], 0, "報告完佳績和原因，接著感謝大家的努力，再引出慶祝聚餐，最連貫。"],
      ["conj", ["whether", "that", "unless", "because"], 0, "let me know whether＝告訴我是否……。"]
    ] });
  ZH6.push({ t: "很高興向大家報告，我們團隊超越了第三季的業績目標。總銷售額達到 240 萬美元，比去年高出 12%。這次成功主要歸功於七月上線的新網路商店。我要感謝大家的努力。為了慶祝，我們將在 10 月 18 日（週五）於 Harbor Grill 舉辦團隊聚餐。請在 10 月 11 日前告訴我的助理你能不能參加。",
    w: [["exceed", "超越"], ["target", "目標"], ["largely", "主要地"], ["celebrate", "慶祝"]],
    q: [[["（指前面整件事，非限定）", "（不能接在逗號後）", "……的東西", "（指人）"]], [["開幕了（過去式）", "開幕（現在式）", "已經開幕", "將開幕"]],
      [["我要感謝大家的努力。", "我們辦公室下週因維修關閉。", "第四季通常在十二月結束。", "Harbor Grill 以海鮮聞名。"], ["✓ 報告佳績後感謝大家，再帶出慶祝，最自然。", "✗ 維修關閉和業績報告無關。", "✗ 季度常識和這份備忘錄無關。", "✗ 餐廳特色放在這裡太早，聚餐還沒提到。"]],
      [["是否", "（不能表示是否）", "除非", "因為"]]] });

  /* ---------- Part 7（翻譯寫在題目後面，最後統一拆開） ---------- */
  const P7S = P7.length;
  P7.push({ title: "Advertisement", text: "FRESH START MOVING COMPANY\n\nMoving to a new home or office? Let Fresh Start do the heavy lifting!\n\n- Local and long-distance moves\n- Free packing boxes for customers who book two weeks in advance\n- Storage available for up to three months\n- All furniture wrapped and protected\n\nOur team has helped more than 5,000 families and businesses move safely since 2012. Call 555-0199 today for a free quote. Weekend moves are available at no extra charge.",
    qs: [
      ["main", "What is being advertised?", ["A moving service", "A furniture store", "A storage building", "A real estate agency"], 0, "廣告在介紹搬家公司的服務。", "這則廣告在宣傳什麼？", ["搬家服務", "家具店", "倉儲大樓", "房地產仲介"], "FRESH START MOVING COMPANY"],
      ["detail", "How can customers receive free boxes?", ["By booking two weeks early", "By moving on a weekend", "By calling before noon", "By moving long-distance"], 0, "提前兩週預約就送免費紙箱。", "顧客怎樣可以拿到免費紙箱？", ["提前兩週預約", "在週末搬家", "中午前打電話", "長途搬家"], "Free packing boxes for customers who book two weeks in advance"],
      ["detail", "What is mentioned about weekend moves?", ["They cost the same as weekday moves.", "They must be booked a month early.", "They are only for businesses.", "They are not available in winter."], 0, "週末搬家不加價。", "關於週末搬家，文中提到什麼？", ["和平日價格一樣。", "必須提前一個月預約。", "只限公司行號。", "冬天不提供。"], "Weekend moves are available at no extra charge."]
    ] });
  ZH7.push({ t: "FRESH START 搬家公司\n\n要搬新家或新辦公室嗎？粗重的活交給 Fresh Start！\n\n- 市區與長途搬家\n- 提前兩週預約的顧客免費提供打包紙箱\n- 提供最長三個月的倉儲\n- 所有家具都會包裹保護\n\n自 2012 年以來，我們的團隊已幫助超過五千個家庭和企業安全搬遷。今天就撥 555-0199 免費估價。週末搬家不加價。",
    w: [["heavy lifting", "粗重的工作"], ["in advance", "事先"], ["quote", "報價"], ["at no extra charge", "不另收費"]], q: [] });

  P7.push({ title: "E-mail", text: "To: Rachel Adams\nFrom: Hotel Bellview Reservations\nDate: March 3\nSubject: Booking confirmation #8812\n\nDear Ms. Adams,\n\nThank you for choosing Hotel Bellview. We are pleased to confirm your reservation for a deluxe room from March 14 to March 17. Your rate of $140 per night includes breakfast and free Wi-Fi.\n\nCheck-in begins at 3:00 P.M., and check-out is at 11:00 A.M. If you arrive early, our front desk can store your luggage. You may cancel your booking free of charge until 48 hours before your arrival date.\n\nWe look forward to welcoming you.\n\nHotel Bellview Reservations",
    qs: [
      ["main", "What is the purpose of the e-mail?", ["To confirm a hotel booking", "To advertise a new hotel", "To request a payment", "To apologize for a problem"], 0, "信中確認她的訂房。", "這封 e-mail 的目的是什麼？", ["確認飯店訂房", "宣傳新飯店", "要求付款", "為問題道歉"], "We are pleased to confirm your reservation"],
      ["detail", "How many nights will Ms. Adams stay?", ["Three", "Two", "Four", "Five"], 0, "3 月 14 日入住、17 日退房，共三晚。", "Adams 女士會住幾晚？", ["三晚", "兩晚", "四晚", "五晚"], "from March 14 to March 17"],
      ["detail", "What can guests do if they arrive early?", ["Leave their bags at the front desk", "Check in at noon", "Have breakfast for free", "Upgrade their room"], 0, "提早到的話，櫃檯可以寄放行李。", "提早到的房客可以怎麼做？", ["把行李寄放在櫃檯", "中午入住", "免費吃早餐", "升級房間"], "our front desk can store your luggage"],
      ["infer", "By when can Ms. Adams cancel without paying?", ["March 12", "March 13", "March 14", "March 3"], 0, "抵達日（3/14）前 48 小時，也就是 3 月 12 日前可免費取消。", "Adams 女士最晚何時取消不用付費？", ["3 月 12 日", "3 月 13 日", "3 月 14 日", "3 月 3 日"], "You may cancel your booking free of charge until 48 hours before your arrival date."]
    ] });
  ZH7.push({ t: "收件人：Rachel Adams\n寄件人：Bellview 飯店訂房組\n日期：3 月 3 日\n主旨：訂房確認 #8812\n\nAdams 女士您好：\n\n感謝您選擇 Bellview 飯店。很高興確認您 3 月 14 日至 3 月 17 日的豪華客房預訂。每晚 140 美元的房價含早餐和免費 Wi-Fi。\n\n入住時間從下午 3 點開始，退房時間是上午 11 點。如果您提早抵達，櫃檯可以幫您寄放行李。抵達日前 48 小時以前取消訂房，不收任何費用。\n\n期待您的光臨。\n\nBellview 飯店訂房組",
    w: [["reservation", "預訂"], ["deluxe", "豪華的"], ["luggage", "行李"], ["free of charge", "免費"]], q: [] });

  P7.push({ title: "Text message chain", text: "Omar Haddad [11:02 A.M.]\nHi Julia, are you still at the print shop?\n\nJulia Park [11:03 A.M.]\nYes, I'm picking up the brochures for tomorrow's trade show.\n\nOmar Haddad [11:04 A.M.]\nGreat. Could you also order 200 business cards for Ms. Lee? Her new title is Regional Manager.\n\nJulia Park [11:06 A.M.]\nI just asked. They can have them ready by 4 P.M. today.\n\nOmar Haddad [11:07 A.M.]\nThat works. I'll pick them up on my way home.",
    qs: [
      ["detail", "Why is Ms. Park at the print shop?", ["To collect brochures", "To repair a printer", "To meet a client", "To order posters"], 0, "她在拿明天商展用的小冊子。", "朴女士為什麼在印刷店？", ["拿小冊子", "修印表機", "見客戶", "訂海報"], "I'm picking up the brochures for tomorrow's trade show."],
      ["infer", "What is suggested about Ms. Lee?", ["She has recently been promoted.", "She is attending a trade show alone.", "She works at the print shop.", "She designed the brochures."], 0, "她有新職稱「區域經理」，可推論最近升職了。", "文中暗示李女士怎樣？", ["她最近升職了。", "她會一個人去商展。", "她在印刷店工作。", "她設計了小冊子。"], "Her new title is Regional Manager."],
      ["intent", "At 11:07 A.M., what does Mr. Haddad mean when he writes, \"That works\"?", ["The timing is acceptable.", "The machine has been fixed.", "The price is reasonable.", "The design looks good."], 0, "朴女士說四點可以好，他回 That works＝這個時間可以。", "11:07 Haddad 先生寫「That works」是什麼意思？", ["這個時間可以。", "機器修好了。", "價格合理。", "設計看起來不錯。"], "They can have them ready by 4 P.M. today."]
    ] });
  ZH7.push({ t: "Omar Haddad［上午 11:02］\n嗨 Julia，你還在印刷店嗎？\n\nJulia Park［上午 11:03］\n對，我在拿明天商展要用的小冊子。\n\nOmar Haddad［上午 11:04］\n太好了。可以順便幫李女士訂兩百張名片嗎？她的新職稱是區域經理。\n\nJulia Park［上午 11:06］\n我剛問了，他們今天下午四點前可以做好。\n\nOmar Haddad［上午 11:07］\n可以。我下班回家順路去拿。",
    w: [["print shop", "印刷店"], ["brochure", "小冊子"], ["title", "職稱"], ["on my way home", "回家順路"]], q: [] });

  P7.push({ title: "Notice", text: "NOTICE: ELEVATOR MAINTENANCE\n\nThe elevators in the Westgate Office Tower will undergo annual safety inspections on Saturday, September 21, from 8:00 A.M. to 4:00 P.M. Only one elevator will be out of service at a time, so at least two elevators will remain available throughout the day.\n\nTenants who are planning to move furniture or large deliveries on that day should contact building management in advance to reserve the service elevator. Please note that the service elevator will not be available between 1:00 and 3:00 P.M.\n\nWe apologize for any inconvenience.",
    qs: [
      ["main", "What is the purpose of the notice?", ["To announce scheduled inspections", "To introduce new elevators", "To report an accident", "To change office hours"], 0, "公告通知電梯年度安全檢查。", "這則公告的目的是什麼？", ["宣布預定的檢查", "介紹新電梯", "報告意外", "更改辦公時間"], "will undergo annual safety inspections"],
      ["detail", "How many elevators will be out of service at the same time?", ["One", "Two", "Three", "None"], 0, "一次只停一台。", "同一時間會有幾台電梯停用？", ["一台", "兩台", "三台", "沒有"], "Only one elevator will be out of service at a time"],
      ["detail", "What should tenants who plan to move furniture do?", ["Reserve the service elevator", "Use the stairs", "Move before 8 A.M.", "Hire a moving company"], 0, "要事先聯絡管理處預約貨梯。", "打算搬家具的住戶應該怎麼做？", ["預約貨梯", "走樓梯", "早上 8 點前搬", "請搬家公司"], "should contact building management in advance to reserve the service elevator"],
      ["detail", "When will the service elevator be unavailable?", ["From 1:00 to 3:00 P.M.", "From 8:00 A.M. to noon", "All day", "After 4:00 P.M."], 0, "貨梯下午 1 點到 3 點不能用。", "貨梯什麼時候不能用？", ["下午 1 點到 3 點", "上午 8 點到中午", "整天", "下午 4 點以後"], "the service elevator will not be available between 1:00 and 3:00 P.M."]
    ] });
  ZH7.push({ t: "公告：電梯維修\n\nWestgate 辦公大樓的電梯將在 9 月 21 日（週六）上午 8 點到下午 4 點進行年度安全檢查。一次只會停用一台，所以整天至少會有兩台電梯可以使用。\n\n當天打算搬運家具或大型貨物的住戶，請事先聯絡大樓管理處預約貨梯。請注意，貨梯下午 1 點到 3 點不能使用。\n\n造成不便，敬請見諒。",
    w: [["undergo", "接受（檢查等）"], ["out of service", "停用"], ["tenant", "租戶"], ["service elevator", "貨梯"]], q: [] });

  P7.push({ title: "Article", text: "MAPLEWOOD — A new bicycle-sharing program will start in Maplewood next month. The city will place 300 bicycles at 40 stations around downtown, including the train station, City Hall, and Lakeside Park.\n\nUsers can rent a bike through a smartphone app for $2 per 30 minutes, or buy a monthly pass for $20. Mayor Linda Brooks said the program is part of the city's plan to reduce traffic and air pollution. \"We hope more people will choose to ride instead of drive for short trips,\" she said.\n\nIf the program is popular, the city plans to add 200 more bicycles and expand it to nearby neighborhoods next year.",
    qs: [
      ["main", "What is the article mainly about?", ["A new transportation program", "The opening of a train station", "A new city mayor", "A bicycle race"], 0, "整篇在講新的共享單車計畫。", "這篇文章主要在講什麼？", ["新的交通計畫", "火車站啟用", "新任市長", "自行車比賽"], "A new bicycle-sharing program will start in Maplewood next month."],
      ["detail", "How much does a monthly pass cost?", ["$20", "$2", "$30", "$40"], 0, "月票 20 美元。", "月票多少錢？", ["20 美元", "2 美元", "30 美元", "40 美元"], "or buy a monthly pass for $20"],
      ["detail", "According to Ms. Brooks, why was the program created?", ["To reduce traffic and pollution", "To attract tourists", "To create jobs", "To raise money for parks"], 0, "市長說是為了減少交通量和空氣汙染。", "根據 Brooks 女士，這個計畫為什麼要推出？", ["減少交通量和汙染", "吸引觀光客", "創造工作機會", "幫公園募款"], "part of the city's plan to reduce traffic and air pollution"],
      ["infer", "What might happen next year?", ["More bicycles may be added.", "The program may end.", "Prices may increase.", "The app may be replaced."], 0, "如果受歡迎，明年會再增加兩百台並擴大範圍。", "明年可能會發生什麼事？", ["可能增加更多單車。", "計畫可能結束。", "價格可能上漲。", "App 可能被替換。"], "the city plans to add 200 more bicycles"]
    ] });
  ZH7.push({ t: "MAPLEWOOD 報導 — Maplewood 下個月將推出新的共享單車計畫。市政府會在市中心四十個站點放置三百輛單車，包括火車站、市政廳和湖濱公園。\n\n使用者可以用手機 App 租車，每 30 分鐘 2 美元，或購買每月 20 美元的月票。市長 Linda Brooks 表示，這個計畫是城市減少交通量和空氣汙染計畫的一部分。「我們希望更多人短程移動時選擇騎車而不是開車，」她說。\n\n如果計畫受歡迎，市政府打算明年再增加兩百輛單車，並擴大到鄰近社區。",
    w: [["bicycle-sharing", "共享單車"], ["station", "站點"], ["monthly pass", "月票"], ["expand", "擴大"]], q: [] });

  P7.push({ title: "Online chat discussion", text: "Nina Patel [9:30 A.M.]\nGood morning, team. The client in Seoul wants to see a demo of our new software next week. Who's available?\n\nBrian Lee [9:32 A.M.]\nI'm in Singapore until Wednesday, but I could join by video.\n\nSofia Gomez [9:33 A.M.]\nI can go to Seoul. I gave the same demo in Tokyo last month.\n\nNina Patel [9:35 A.M.]\nPerfect. Sofia, please book your flight for Thursday. Brian, could you prepare the updated price list?\n\nBrian Lee [9:36 A.M.]\nWill do. I'll send it to Sofia by Tuesday.",
    qs: [
      ["main", "What is the discussion mainly about?", ["Planning a product demonstration", "Hiring new staff", "Opening an office in Seoul", "Fixing a software problem"], 0, "討論誰去首爾為客戶示範新軟體。", "這段討論主要在講什麼？", ["安排產品示範", "招募新員工", "在首爾開辦公室", "修軟體問題"], "The client in Seoul wants to see a demo of our new software next week."],
      ["infer", "Why was Ms. Gomez chosen to go to Seoul?", ["She has given the demo before.", "She lives in Seoul.", "She speaks Korean.", "She is the team leader."], 0, "她上個月在東京做過同樣的示範，經驗最直接。", "為什麼選 Gomez 女士去首爾？", ["她以前做過這個示範。", "她住在首爾。", "她會說韓文。", "她是組長。"], "I gave the same demo in Tokyo last month."],
      ["intent", "At 9:36 A.M., what does Mr. Lee mean when he writes, \"Will do\"?", ["He agrees to prepare a document.", "He will travel to Seoul.", "He will book a flight.", "He will join the demo in person."], 0, "Patel 請他準備價目表，他回 Will do＝好，我會做。", "9:36 Lee 先生寫「Will do」是什麼意思？", ["他同意準備文件。", "他會去首爾。", "他會訂機票。", "他會親自參加示範。"], "Brian, could you prepare the updated price list?"]
    ] });
  ZH7.push({ t: "Nina Patel［上午 9:30］\n大家早。首爾的客戶下週想看我們新軟體的示範。誰有空？\n\nBrian Lee［上午 9:32］\n我週三前都在新加坡，不過可以視訊參加。\n\nSofia Gomez［上午 9:33］\n我可以去首爾。我上個月在東京做過同樣的示範。\n\nNina Patel［上午 9:35］\n太好了。Sofia，請訂週四的機票。Brian，可以請你準備最新的價目表嗎？\n\nBrian Lee［上午 9:36］\n沒問題。我週二前寄給 Sofia。",
    w: [["demo", "示範"], ["by video", "用視訊"], ["price list", "價目表"]], q: [] });

  P7.push({ title: "Letter", text: "Dear Mr. Kowalski,\n\nOn behalf of the Greenfield Business Association, I am pleased to invite you to speak at our annual Small Business Forum on November 8 at the Greenfield Convention Center.\n\nThis year's theme is \"Growing Your Business Online.\" Because your company has been so successful with online sales, we believe our members would greatly benefit from hearing about your experience. Each speaker will have 30 minutes, followed by 15 minutes for questions.\n\nWe will cover your travel expenses and provide one night's accommodation at the Greenfield Hotel. Please let me know by October 1 whether you are able to accept our invitation.\n\nSincerely,\nAmanda Price\nEvents Coordinator",
    qs: [
      ["main", "Why did Ms. Price write the letter?", ["To invite someone to give a talk", "To ask for a donation", "To announce a new association", "To confirm a hotel booking"], 0, "她邀請 Kowalski 先生在論壇上演講。", "Price 女士為什麼寫這封信？", ["邀請某人演講", "請求捐款", "宣布新協會", "確認飯店訂房"], "I am pleased to invite you to speak"],
      ["infer", "Why was Mr. Kowalski chosen?", ["His business has done well selling online.", "He is a member of the association.", "He organized last year's forum.", "He owns a hotel."], 0, "他的公司網路銷售很成功，主題剛好是線上經營。", "為什麼選 Kowalski 先生？", ["他的公司網路銷售做得很好。", "他是協會會員。", "他籌辦了去年的論壇。", "他擁有一家飯店。"], "Because your company has been so successful with online sales"],
      ["detail", "How long will each speaker talk before taking questions?", ["30 minutes", "15 minutes", "45 minutes", "One hour"], 0, "每位講者講 30 分鐘，之後問答 15 分鐘。", "每位講者在問答前會講多久？", ["30 分鐘", "15 分鐘", "45 分鐘", "一小時"], "Each speaker will have 30 minutes"],
      ["detail", "What will the association provide?", ["Travel costs and a hotel room", "A speaking fee", "Free meals for a week", "A booth at the forum"], 0, "協會負擔交通費並提供一晚住宿。", "協會會提供什麼？", ["交通費和住宿", "演講費", "一週的免費餐點", "論壇的攤位"], "We will cover your travel expenses and provide one night's accommodation"]
    ] });
  ZH7.push({ t: "Kowalski 先生您好：\n\n我謹代表 Greenfield 商業協會，誠摯邀請您在 11 月 8 日於 Greenfield 會議中心舉行的年度小型企業論壇上演講。\n\n今年的主題是「在網路上擴展您的事業」。因為貴公司的網路銷售非常成功，我們相信會員聽了您的經驗會獲益良多。每位講者有 30 分鐘，之後有 15 分鐘的問答。\n\n我們會負擔您的交通費，並提供 Greenfield 飯店一晚住宿。請在 10 月 1 日前告訴我您是否能接受邀請。\n\n活動統籌 Amanda Price 敬上",
    w: [["on behalf of", "代表"], ["forum", "論壇"], ["benefit", "受益"], ["accommodation", "住宿"]], q: [] });

  P7.push({ title: "Schedule + E-mail", text: "PASSAGE 1 — Training schedule\n\nNew Employee Orientation — Week of May 5\n\nMonday | 9:00 A.M. | Company history and values | Room A\nTuesday | 10:00 A.M. | Computer systems training | Room C\nWednesday | 2:00 P.M. | Health and safety | Room A\nThursday | 9:00 A.M. | Meeting with department heads | Room B\n\nPASSAGE 2 — E-mail\n\nTo: New employees\nFrom: Grace Liu, Human Resources\nDate: May 2\nSubject: Orientation change\n\nHello everyone,\n\nWelcome to the company! Please note one change to next week's orientation schedule. Because Room C is being repainted, Tuesday's session will take place in Room A instead. The time will not change. Also, please bring a photo ID on Monday so that we can make your employee badges.\n\nSee you soon,\nGrace Liu",
    qs: [
      ["main", "What is the main purpose of the e-mail?", ["To announce a schedule change", "To introduce a new manager", "To cancel the orientation", "To request a photo"], 0, "通知週二的課程換教室。", "這封 e-mail 的主要目的是什麼？", ["通知時程異動", "介紹新經理", "取消新人訓練", "要求照片"], "Please note one change to next week's orientation schedule."],
      ["infer", "Where will the computer systems training be held?", ["In Room A", "In Room B", "In Room C", "Online"], 0, "雙篇比對：電腦系統訓練原本在 C 教室，因為 C 在粉刷，改到 A 教室。", "電腦系統訓練會在哪裡上課？", ["A 教室", "B 教室", "C 教室", "線上"], "Tuesday's session will take place in Room A instead"],
      ["detail", "Why is Room C unavailable?", ["It is being painted.", "It is too small.", "It is reserved for a meeting.", "Its computers are broken."], 0, "C 教室在重新粉刷。", "為什麼 C 教室不能用？", ["正在粉刷。", "太小。", "被預約開會。", "電腦壞了。"], "Because Room C is being repainted"],
      ["detail", "What should new employees bring on Monday?", ["A photo ID", "A laptop", "A signed contract", "Their schedule"], 0, "週一要帶有照片的證件做員工證。", "新員工週一要帶什麼？", ["有照片的證件", "筆電", "簽好的合約", "他們的課表"], "please bring a photo ID on Monday"],
      ["detail", "When will new employees meet department heads?", ["On Thursday morning", "On Monday morning", "On Wednesday afternoon", "On Tuesday morning"], 0, "課表上週四上午 9 點和部門主管見面。", "新員工何時和部門主管見面？", ["週四上午", "週一上午", "週三下午", "週二上午"], "Thursday | 9:00 A.M. | Meeting with department heads"]
    ] });
  ZH7.push({ t: "第 1 篇：訓練課表\n\n新進員工訓練 — 5 月 5 日那週\n\n週一 | 上午 9:00 | 公司歷史與價值 | A 教室\n週二 | 上午 10:00 | 電腦系統訓練 | C 教室\n週三 | 下午 2:00 | 健康與安全 | A 教室\n週四 | 上午 9:00 | 與部門主管會面 | B 教室\n\n第 2 篇：e-mail\n\n收件人：新進員工\n寄件人：人資部 Grace Liu\n日期：5 月 2 日\n主旨：新人訓練異動\n\n大家好：\n\n歡迎加入公司！請注意下週新人訓練課表有一項異動。因為 C 教室在重新粉刷，週二的課程改在 A 教室上課，時間不變。另外，週一請帶有照片的證件，讓我們製作員工證。\n\n很快見，\nGrace Liu",
    w: [["orientation", "新人訓練"], ["department head", "部門主管"], ["repaint", "重新粉刷"], ["badge", "識別證"]], q: [] });

  P7.push({ title: "Advertisement + Review", text: "PASSAGE 1 — Advertisement\n\nBella Cucina — Authentic Italian Dining\n\nNow open on Grant Street! Enjoy homemade pasta, wood-fired pizza, and fresh desserts.\nLunch specials: Monday to Friday, 11:30 A.M.–2:00 P.M. — any pasta dish with salad for $12\nPrivate dining room available for groups of up to 20 people.\nReservations recommended on weekends.\n\nPASSAGE 2 — Online review\n\nRated 4 out of 5 stars\nPosted by Kim T.\n\nI had lunch at Bella Cucina last Tuesday with three coworkers. We all ordered the lunch special, and the pasta was excellent — clearly made by hand. The salad was fresh, too. The only problem was the wait. The restaurant was very busy, and our food took almost 40 minutes to arrive, so we were late getting back to the office. Next time, I'll come for dinner when I'm not in a hurry.",
    qs: [
      ["main", "What is the purpose of the advertisement?", ["To promote a new restaurant", "To announce a cooking class", "To hire kitchen staff", "To advertise a bakery"], 0, "廣告在宣傳 Grant 街新開的義大利餐廳。", "這則廣告的目的是什麼？", ["宣傳新餐廳", "宣布烹飪課", "招募廚房人員", "宣傳麵包店"], "Now open on Grant Street!"],
      ["infer", "How much did Kim T. most likely pay for the lunch?", ["$12", "$20", "$40", "$4"], 0, "雙篇比對：她點午間特餐，廣告寫義大利麵加沙拉 12 美元。", "Kim T. 的午餐最可能付了多少錢？", ["12 美元", "20 美元", "40 美元", "4 美元"], "any pasta dish with salad for $12"],
      ["detail", "What did Kim T. like about the meal?", ["The quality of the pasta", "The short wait", "The private room", "The low price of drinks"], 0, "她說義大利麵很棒，明顯是手工做的。", "Kim T. 喜歡這餐的哪一點？", ["義大利麵的品質", "等候時間短", "包廂", "飲料便宜"], "the pasta was excellent"],
      ["detail", "What problem did Kim T. mention?", ["The food was slow to arrive.", "The salad was not fresh.", "The bill was wrong.", "The restaurant was closed."], 0, "餐點等了將近 40 分鐘才上。", "Kim T. 提到什麼問題？", ["上菜很慢。", "沙拉不新鮮。", "帳單算錯。", "餐廳沒開。"], "our food took almost 40 minutes to arrive"]
    ] });
  ZH7.push({ t: "第 1 篇：廣告\n\nBella Cucina — 道地義大利料理\n\nGrant 街新開幕！享用手工義大利麵、窯烤披薩和新鮮甜點。\n午間特餐：週一到週五上午 11:30 到下午 2:00 — 任選一道義大利麵加沙拉 12 美元\n包廂最多可容納 20 人。\n週末建議訂位。\n\n第 2 篇：網路評論\n\n評分 4／5 顆星\nKim T. 發表\n\n上週二我和三位同事在 Bella Cucina 吃午餐。我們都點了午間特餐，義大利麵非常好吃，明顯是手工做的，沙拉也很新鮮。唯一的問題是等太久。餐廳很忙，我們的餐點等了將近 40 分鐘才上，結果回辦公室遲到了。下次我會在不趕時間的晚上來。",
    w: [["authentic", "道地的"], ["homemade", "手工自製的"], ["wood-fired", "窯烤的"], ["in a hurry", "趕時間"]], q: [] });

  P7.push({ title: "E-mail + Form + Notice", text: "PASSAGE 1 — E-mail\n\nTo: All Staff\nFrom: Facilities Team\nDate: January 6\nSubject: Parking permits\n\nNew parking permits for this year are now available. Please complete the attached request form and return it to the facilities office by January 17. Permits for the main garage cost $30 per month, and permits for the outdoor lot are free. Because space in the main garage is limited, permits will be given to employees who live farthest from the office first.\n\nPASSAGE 2 — Request form\n\nName: Marcus Lin\nDepartment: Accounting\nDistance from home to office: 3 km\nRequested location: Main garage\nVehicle: Gray sedan\n\nPASSAGE 3 — Notice\n\nParking update — January 24\nAll main garage permits have been assigned. Employees who requested the main garage but did not receive a permit have been given an outdoor lot permit instead. Permits can be collected from the facilities office starting January 27.",
    qs: [
      ["main", "What is the purpose of the e-mail?", ["To explain how to get a parking permit", "To announce a new garage", "To raise parking fees", "To close the outdoor lot"], 0, "信中說明今年的停車證怎麼申請。", "這封 e-mail 的目的是什麼？", ["說明如何申請停車證", "宣布新車庫", "調漲停車費", "關閉戶外停車場"], "New parking permits for this year are now available."],
      ["detail", "How much does an outdoor lot permit cost?", ["Nothing", "$30 per month", "$17 per month", "$27 per month"], 0, "戶外停車場的停車證免費。", "戶外停車場的停車證多少錢？", ["免費", "每月 30 美元", "每月 17 美元", "每月 27 美元"], "permits for the outdoor lot are free"],
      ["infer", "What is most likely true about Mr. Lin?", ["He received an outdoor lot permit.", "He pays $30 per month for parking.", "He works in the facilities office.", "He submitted his form late."], 0, "三篇比對：車庫優先給住最遠的人，他只住 3 公里，很可能沒排到；公告說沒排到車庫的人改發戶外停車證。", "關於 Lin 先生，下列何者最可能為真？", ["他拿到戶外停車場的停車證。", "他每月付 30 美元停車費。", "他在總務處工作。", "他晚交了表格。"], "Employees who requested the main garage but did not receive a permit have been given an outdoor lot permit instead."],
      ["detail", "When can employees pick up their permits?", ["From January 27", "From January 6", "From January 17", "From January 24"], 0, "1 月 27 日起可到總務處領取。", "員工何時可以領停車證？", ["1 月 27 日起", "1 月 6 日起", "1 月 17 日起", "1 月 24 日起"], "Permits can be collected from the facilities office starting January 27."],
      ["detail", "Why are main garage permits given to some employees first?", ["Because there are few spaces", "Because those employees pay more", "Because they are managers", "Because they drive large vehicles"], 0, "車庫空間有限，所以優先給住最遠的員工。", "為什麼車庫停車證要先給某些員工？", ["因為車位很少", "因為那些員工付比較多", "因為他們是主管", "因為他們開大車"], "Because space in the main garage is limited"]
    ] });
  ZH7.push({ t: "第 1 篇：e-mail\n\n收件人：全體員工\n寄件人：總務組\n日期：1 月 6 日\n主旨：停車證\n\n今年的新停車證開放申請了。請填寫附件的申請表，並在 1 月 17 日前交回總務處。主車庫的停車證每月 30 美元，戶外停車場的停車證免費。因為主車庫車位有限，會優先發給住得離公司最遠的員工。\n\n第 2 篇：申請表\n\n姓名：Marcus Lin\n部門：會計部\n住家到公司距離：3 公里\n申請地點：主車庫\n車輛：灰色轎車\n\n第 3 篇：公告\n\n停車更新 — 1 月 24 日\n主車庫的停車證已全部發完。申請主車庫但沒排到的員工，已改發戶外停車場的停車證。1 月 27 日起可到總務處領取停車證。",
    w: [["permit", "許可證"], ["garage", "室內停車場"], ["outdoor lot", "戶外停車場"], ["assign", "分配"]], q: [] });

  P7.push({ title: "Web page", text: "ABOUT GREENLEAF CLEANING PRODUCTS\n\nGreenleaf was founded in 2009 by two chemists, Sarah Ng and David Ortiz, who wanted to create cleaning products that were safe for families and the environment. All of our products are made from plant-based ingredients and come in bottles made from 100 percent recycled plastic.\n\nToday, Greenleaf products are sold in more than 3,000 stores across the country. Last year, we opened our first factory outside the country, in Canada, to meet growing demand.\n\nWe also give back to the community. For every bottle sold, Greenleaf donates five cents to organizations that clean up rivers and beaches.",
    qs: [
      ["main", "What is the main purpose of the Web page?", ["To describe a company's background", "To advertise a sale", "To recruit chemists", "To explain how to recycle"], 0, "網頁介紹公司的創立、產品和現況。", "這個網頁的主要目的是什麼？", ["介紹公司背景", "宣傳特價", "招募化學家", "說明如何回收"], "ABOUT GREENLEAF CLEANING PRODUCTS"],
      ["detail", "What is mentioned about Greenleaf's bottles?", ["They are made from recycled material.", "They can be refilled in stores.", "They are made in Canada.", "They are sold separately."], 0, "瓶子是百分之百回收塑膠做的。", "關於 Greenleaf 的瓶子，文中提到什麼？", ["用回收材料做的。", "可以在店裡補充。", "在加拿大製造。", "分開販售。"], "come in bottles made from 100 percent recycled plastic"],
      ["infer", "Why did Greenleaf open a factory in Canada?", ["To produce more products", "To lower its prices", "To move its headquarters", "To hire more chemists"], 0, "為了因應增加的需求，也就是要生產更多產品。", "Greenleaf 為什麼在加拿大設廠？", ["為了生產更多產品", "為了降價", "為了搬總部", "為了雇更多化學家"], "to meet growing demand"],
      ["detail", "What does Greenleaf do for every bottle sold?", ["It donates money to environmental groups.", "It plants a tree.", "It gives customers a coupon.", "It recycles an old bottle."], 0, "每賣一瓶捐五分錢給清理河川和海灘的團體。", "Greenleaf 每賣出一瓶會做什麼？", ["捐錢給環保團體。", "種一棵樹。", "給顧客折價券。", "回收一個舊瓶子。"], "Greenleaf donates five cents to organizations that clean up rivers and beaches"]
    ] });
  ZH7.push({ t: "關於 GREENLEAF 清潔用品\n\nGreenleaf 由兩位化學家 Sarah Ng 和 David Ortiz 在 2009 年創立，他們想做出對家人和環境都安全的清潔用品。我們所有產品都用植物性成分製成，瓶子是百分之百回收塑膠做的。\n\n現在，Greenleaf 的產品在全國三千多家商店販售。去年，為了因應不斷增加的需求，我們在加拿大開了第一座海外工廠。\n\n我們也回饋社會。每賣出一瓶，Greenleaf 就捐五分錢給清理河川和海灘的團體。",
    w: [["chemist", "化學家"], ["plant-based", "植物性的"], ["demand", "需求"], ["give back", "回饋"]], q: [] });

  for (let i = P7S; i < P7.length; i++) {
    ZH7[i].q = P7[i].qs.map(r => [r[5], r[6], r[7]]);
    P7[i].qs = P7[i].qs.map(r => r.slice(0, 5));
  }
})();
