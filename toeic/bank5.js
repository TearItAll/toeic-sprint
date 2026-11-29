/* 練習題庫擴充（2026.12）：Part 5 共 40 題、Part 6 共 4 篇、Part 7 共 6 組，一般難度。
   放在 mock.js 後面載入，才不會改到模考卷和已作答題目的編號。 */
(function () {
  const add5 = (skill, stem, opts, ans, expl, t, oz, w) => { P5.push([skill, stem, opts, ans, expl]); ZH5.push([t, oz, w || []]); };

  /* ---------- Part 5 ---------- */
  add5("verbal", "The manager agreed ------- the deadline by one week.", ["to extend", "extending", "extend", "extended"], 0, "agree to V＝同意做某事。", "經理同意把截止日延後一週。", ["延長（不定詞）", "延長（動名詞）", "延長（原形）", "延長（過去式）"], [["deadline", "截止日"]]);
  add5("verbal", "Mr. Sato is used to ------- long distances for work.", ["traveling", "travel", "traveled", "be traveling"], 0, "be used to + V-ing＝習慣於做某事；這裡的 to 是介系詞。", "佐藤先生習慣為了工作長途出差。", ["出差（動名詞）", "出差（原形）", "出差（過去式）", "（錯誤用法）"], [["distance", "距離"]]);
  add5("verbal", "The instructions ------- with the printer are easy to follow.", ["included", "including", "include", "includes"], 0, "說明書是「被附上」的，用過去分詞 included 修飾 instructions。主要動詞是 are。", "印表機附的說明書很容易照著做。", ["附上的（過去分詞）", "包括（介系詞／現在分詞）", "包括（原形）", "包括（第三人稱）"], [["instructions", "說明書"]]);
  add5("verbal", "Please remember ------- the door when you leave the laboratory.", ["to lock", "locking", "lock", "locked"], 0, "remember to V＝記得要去做（還沒做）；remember V-ing 是記得做過。", "離開實驗室時請記得鎖門。", ["鎖（不定詞）", "鎖（動名詞）", "鎖（原形）", "鎖（過去式）"], [["laboratory", "實驗室"]]);
  add5("verbal", "------- by the city council, the new park will open next spring.", ["Funded", "Funding", "To fund", "Funds"], 0, "公園是「被」市議會出資的，分詞構句用過去分詞 Funded。", "由市議會出資的新公園將在明年春天開放。", ["被出資（過去分詞）", "出資（現在分詞）", "為了出資", "資金"], [["city council", "市議會"]]);
  add5("verbal", "The company is committed to ------- its carbon emissions.", ["reducing", "reduce", "reduced", "be reduced"], 0, "be committed to + V-ing＝致力於；to 是介系詞。", "公司致力於減少碳排放。", ["減少（動名詞）", "減少（原形）", "減少（過去式）", "被減少"], [["emission", "排放"]]);
  add5("pos", "The new hotel is ------- located near the airport.", ["conveniently", "convenient", "convenience", "convene"], 0, "修飾過去分詞 located 用副詞 conveniently。", "新飯店位在機場附近，交通便利。", ["便利地 (adv.)", "便利的 (adj.)", "便利 (n.)", "召集 (v.)"], []);
  add5("pos", "Mr. Hassan's ------- to the project was praised by the director.", ["contribution", "contribute", "contributor", "contributed"], 0, "所有格 Mr. Hassan's 後面接名詞；contribution to＝對……的貢獻。contributor 指人，語意不合。", "Hassan 先生對專案的貢獻受到主任稱讚。", ["貢獻 (n.)", "貢獻 (v.)", "貢獻者 (n.)", "貢獻了"], [["praise", "稱讚"]]);
  add5("pos", "The survey results were ------- different from what we expected.", ["completely", "complete", "completion", "completed"], 0, "修飾形容詞 different 用副詞 completely。", "調查結果和我們預期的完全不同。", ["完全地 (adv.)", "完整的 (adj.)", "完成 (n.)", "完成的"], []);
  add5("pos", "Our technicians provide ------- support to all customers.", ["reliable", "reliably", "reliability", "rely"], 0, "名詞 support 前面用形容詞 reliable。", "我們的技術人員為所有顧客提供可靠的支援。", ["可靠的 (adj.)", "可靠地 (adv.)", "可靠性 (n.)", "依賴 (v.)"], [["technician", "技術人員"]]);
  add5("pos", "The CEO spoke ------- about the company's future plans.", ["optimistically", "optimistic", "optimism", "optimist"], 0, "修飾動詞 spoke 用副詞 optimistically。", "執行長樂觀地談到公司的未來計畫。", ["樂觀地 (adv.)", "樂觀的 (adj.)", "樂觀 (n.)", "樂觀者 (n.)"], []);
  add5("tense", "We ------- the new system for three months, and it works well.", ["have been using", "are using", "used", "will use"], 0, "for three months 到現在仍持續，用現在完成進行式。", "我們已經用新系統三個月了，運作得很好。", ["一直在用", "正在用", "用了（過去式）", "將會用"], []);
  add5("tense", "When Ms. Rossi arrived at the station, the train ------- already left.", ["had", "has", "was", "is"], 0, "比過去（arrived）更早發生的事，用過去完成式 had left。", "Rossi 女士到車站時，火車已經開走了。", ["已經（過去完成式）", "已經（現在完成式）", "是（過去式）", "是（現在式）"], []);
  add5("tense", "The board ------- the merger proposal at next Monday's meeting.", ["will discuss", "discussed", "has discussed", "discussing"], 0, "next Monday 是未來，用 will discuss。", "董事會將在下週一的會議上討論合併提案。", ["將討論", "討論了", "已經討論", "討論中"], [["merger", "合併"]]);
  add5("voice", "The quarterly results ------- at the shareholders' meeting yesterday.", ["were presented","presented","have presented","presenting"], 0, "結果是「被報告」的，yesterday 用過去式被動 were presented。", "季度成果在昨天的股東會上報告了。", ["被報告（過去被動）","報告（主動）","已報告（主動）","報告中"], [["quarterly","每季的"]]);
  add5("voice", "All visitors ------- to sign in at the front desk.", ["are asked","ask","asking","have asked"], 0, "訪客「被要求」登記，be asked to V。", "所有訪客都須在櫃檯登記。", ["被要求","要求（主動）","要求中","已要求（主動）"], [["sign in","登記"]]);
  add5("agree", "The information in these files ------- confidential.", ["is", "are", "were", "have been"], 0, "主詞是 information（不可數，單數），in these files 只是修飾，用 is。", "這些檔案裡的資訊是機密。", ["是（單數）", "是（複數）", "是（複數過去式）", "已經是（複數）"], [["confidential", "機密的"]]);
  add5("agree", "A number of customers ------- asked about the new product.", ["have", "has", "is", "was"], 0, "A number of＝許多，後面接複數名詞，動詞用複數 have。", "許多顧客詢問了這項新產品。", ["已經（複數）", "已經（單數）", "是（單數）", "是（單數過去式）"], []);
  add5("prep", "The store is open from 9 A.M. ------- 9 P.M. every day.", ["to", "by", "at", "on"], 0, "from A to B＝從 A 到 B。", "這家店每天早上 9 點營業到晚上 9 點。", ["到", "在……之前", "在（時間點）", "在（日期）"], []);
  add5("prep", "Please submit your report ------- Friday at noon.", ["by", "until", "since", "during"], 0, "by＝最晚在……之前，截止期限。", "請在週五中午前交報告。", ["最晚在……之前", "直到", "自從", "在……期間"], []);
  add5("prep", "The meeting room is located ------- the end of the hallway.", ["at", "in", "on", "by"], 0, "at the end of＝在……的盡頭，固定說法。", "會議室在走廊的盡頭。", ["在（位置點）", "在……裡面", "在……上面", "在……旁邊"], [["hallway", "走廊"]]);
  add5("prep", "------- the bad weather, the outdoor concert was a great success.", ["Despite", "Although", "Because of", "Even"], 0, "空格後是名詞片語，語意相反，用介系詞 Despite。Although 要接子句。", "儘管天氣不好，戶外音樂會非常成功。", ["儘管（介系詞）", "雖然（連接詞）", "因為", "甚至"], []);
  add5("conj", "Mr. Lee will lead the meeting ------- Ms. Kim is on vacation.", ["while", "during", "for", "meanwhile"], 0, "空格後是子句，要用連接詞 while。during 和 for 是介系詞。", "Kim 女士休假期間，由 Lee 先生主持會議。", ["當……時（連接詞）", "在……期間（介系詞）", "為了；持續", "同時（副詞）"], []);
  add5("conj", "You can pay by credit card ------- by bank transfer.", ["or", "nor", "but", "yet"], 0, "兩種付款方式擇一，用 or。", "你可以用信用卡或銀行轉帳付款。", ["或", "也不", "但是", "然而"], [["bank transfer", "銀行轉帳"]]);
  add5("conj", "------- you complete the training, you will receive a certificate.", ["Once", "Unless", "Although", "Whereas"], 0, "Once＝一旦；完成訓練「就」會拿到證書。", "一完成訓練，你就會拿到證書。", ["一旦", "除非", "雖然", "然而"], [["certificate", "證書"]]);
  add5("pron", "The design team presented ------- ideas to the client.", ["their", "they", "them", "theirs"], 0, "名詞 ideas 前面用所有格 their。", "設計團隊向客戶提出他們的構想。", ["他們的", "他們（主格）", "他們（受格）", "他們的（所有格代名詞）"], []);
  add5("pron", "If you have any questions, please contact ------- at the front desk.", ["us", "we", "our", "ours"], 0, "動詞 contact 後面接受格 us。", "如有任何問題，請到櫃檯找我們。", ["我們（受格）", "我們（主格）", "我們的", "我們的（所有格代名詞）"], []);
  add5("rel", "This is the restaurant ------- we held our company dinner last year.", ["where", "which", "who", "what"], 0, "先行詞是地點，子句結構完整（we held our dinner），用 where。", "這就是我們去年辦公司聚餐的那家餐廳。", ["在那裡", "（需當主詞或受詞）", "（指人）", "……的東西"], []);
  add5("rel", "Ms. Garcia, ------- team won the sales award, will speak at the event.", ["whose", "who", "whom", "which"], 0, "「她的團隊」表所有關係，用 whose。", "Garcia 女士的團隊贏得了業績獎，她將在活動上致詞。", ["她的（所有格關係代名詞）", "她（主格）", "她（受格）", "（指物）"], []);
  add5("comp", "The new laptop is much ------- than the old model.", ["lighter", "lightest", "light", "more light"], 0, "than 前面用比較級；單音節 light 的比較級是 lighter。much 修飾比較級。", "新筆電比舊款輕很多。", ["比較輕", "最輕", "輕的", "（錯誤形式）"], []);
  add5("comp", "This is the ------- successful product we have ever launched.", ["most", "more", "much", "very"], 0, "we have ever... 搭配最高級 the most successful。", "這是我們推出過最成功的產品。", ["最", "比較", "很多", "非常"], [["launch", "推出"]]);
  add5("vocab", "The company will ------- a new marketing strategy next quarter.", ["adopt", "adapt", "adept", "admit"], 0, "adopt a strategy＝採用策略。adapt 是「適應、改編」，常被混淆。", "公司下一季將採用新的行銷策略。", ["採用", "適應；改編", "熟練的", "承認"], [["strategy", "策略"]]);
  add5("vocab", "Please ------- the attached file for more details.", ["refer to", "refer", "regard", "relate"], 0, "refer to＝參閱，後面接受詞要加 to。", "詳情請參閱附件。", ["參閱", "（缺少 to）", "看待", "使有關聯"], [["attached", "附件的"]]);
  add5("vocab", "The hotel offers a ------- shuttle service to the airport.", ["complimentary", "complementary", "competent", "comprehensive"], 0, "complimentary＝免費招待的。complementary 是「互補的」，拼字很像。", "飯店提供往返機場的免費接駁服務。", ["免費的", "互補的", "能幹的", "全面的"], [["shuttle", "接駁車"]]);
  add5("vocab", "Due to the storm, all flights have been ------- until tomorrow.", ["postponed", "posted", "positioned", "possessed"], 0, "因為暴風雨，班機「延後」到明天。", "由於暴風雨，所有班機都延到明天。", ["延後", "張貼", "安置", "擁有"], [["storm", "暴風雨"]]);
  add5("vocab", "The new employee was ------- to the sales department.", ["assigned", "assisted", "assumed", "assured"], 0, "be assigned to＝被分派到。", "新員工被分派到業務部。", ["分派", "協助", "假定", "保證"], []);
  add5("vocab", "We need to ------- the budget before the end of the month.", ["finalize", "finance", "find", "fill"], 0, "finalize the budget＝確定預算。", "我們要在月底前把預算定案。", ["定案", "資助", "找到", "填滿"], []);
  add5("vocab", "The concert was canceled because of low ticket ------- .", ["sales", "seals", "sails", "scales"], 0, "ticket sales＝票房銷售。", "因為門票銷售不佳，演唱會取消了。", ["銷售", "封條", "帆", "規模；秤"], []);
  add5("vocab", "Please ------- from using your mobile phone during the performance.", ["refrain", "remain", "retain", "restrain"], 0, "refrain from V-ing＝避免做某事。restrain 要接受詞。", "演出期間請勿使用手機。", ["避免", "保持", "保留", "克制（及物）"], [["performance", "演出"]]);
  add5("vocab", "The firm has an excellent ------- for customer service.", ["reputation", "repetition", "reception", "resolution"], 0, "have a reputation for＝以……聞名、有……的名聲。", "這家公司的客服名聲很好。", ["名聲", "重複", "接待", "決心"], [["firm", "公司"]]);

  /* ---------- Part 6 ---------- */
  P6.push({ title: "E-mail", head: "To: All Employees\nFrom: Human Resources\nSubject: Health check-ups",
    text: "Free health check-ups will be offered to all employees on May 12 and 13 in the third-floor training room. Each check-up takes about twenty minutes and [1] blood pressure, vision, and hearing tests. [2] Please sign up for a time slot on the HR Web page by May 5. Employees who cannot attend on those days may visit Riverside Clinic [3] the end of the month and submit the receipt for reimbursement. We strongly [4] everyone to take advantage of this opportunity.",
    qs: [
      ["agree", ["includes", "include", "including", "are included"], 0, "主詞是 Each check-up（單數），和 takes 並列，用 includes。"],
      ["context", ["Results will be sent to you privately within two weeks.", "The training room was renovated last year.", "Our company has offices in five countries.", "Many employees enjoy playing sports."], 0, "前句說明檢查項目，接著說結果怎麼通知，最連貫。"],
      ["prep", ["before", "between", "among", "since"], 0, "在月底「之前」去診所，用 before。"],
      ["vocab", ["encourage", "require", "suggest", "insist"], 0, "encourage 人 to V＝鼓勵某人做某事。suggest 和 insist 不能接「人 to V」。"]
    ] });
  ZH6.push({ t: "5 月 12、13 日將在三樓訓練室為全體員工提供免費健康檢查。每次檢查大約二十分鐘，包括血壓、視力和聽力檢查。結果會在兩週內私下寄給您。請在 5 月 5 日前到人資網頁登記時段。那兩天無法參加的員工，可以在月底前到 Riverside 診所檢查，再交收據申請報銷。我們強烈鼓勵大家把握這個機會。",
    w: [["check-up", "健康檢查"], ["time slot", "時段"], ["reimbursement", "報銷"], ["take advantage of", "利用"]],
    q: [[["包括（單數）", "包括（複數）", "包括（分詞）", "被包括"]],
      [["結果會在兩週內私下寄給您。", "訓練室去年整修過。", "我們公司在五個國家有辦公室。", "很多員工喜歡運動。"], ["✓ 介紹完檢查內容，接著說結果怎麼通知，最自然。", "✗ 訓練室整修和健檢無關。", "✗ 公司規模和健檢無關。", "✗ 運動喜好和健檢安排無關。"]],
      [["在……之前", "在……之間", "在……之中", "自從"]], [["鼓勵", "要求", "建議（不能接人 to V）", "堅持"]]] });

  P6.push({ title: "Advertisement", head: "Harborview Cooking School",
    text: "Have you always wanted to cook like a professional? Harborview Cooking School offers [1] classes for beginners and experienced cooks alike. Our instructors are award-winning chefs [2] have worked in some of the city's best restaurants. [3] Classes are kept small, with no more than ten students, so everyone gets personal attention. Sign up before March 1 and receive a free set of kitchen knives. Space is limited, so register [4]!",
    qs: [
      ["pos", ["weekly", "week", "weekend", "weeks"], 0, "名詞 classes 前面用形容詞 weekly（每週的）。"],
      ["rel", ["who", "which", "whose", "where"], 0, "先行詞 chefs 是人，在子句中當主詞，用 who。"],
      ["context", ["They will teach you techniques you can use at home every day.", "The school building used to be a bank.", "Fish is an important part of a healthy diet.", "Restaurants often close on Mondays."], 0, "前句介紹講師，接著說講師會教什麼，最連貫。"],
      ["pos", ["early", "earlier", "earliest", "earliness"], 0, "register early＝早點報名；early 在這裡是副詞。"]
    ] });
  ZH6.push({ t: "你一直想像專業廚師一樣下廚嗎？Harborview 烹飪學校為初學者和有經驗的人都提供每週課程。我們的講師都是得過獎的主廚，曾在城裡數一數二的餐廳工作。他們會教你每天在家都用得上的技巧。課程採小班制，每班不超過十人，每個人都能得到個別指導。3 月 1 日前報名就送一套廚刀。名額有限，請及早報名！",
    w: [["alike", "同樣地"], ["award-winning", "得過獎的"], ["personal attention", "個別指導"], ["register", "報名"]],
    q: [[["每週的", "週 (n.)", "週末", "週（複數）"]], [["（指人，主格）", "（指物）", "……的", "在那裡"]],
      [["他們會教你每天在家都用得上的技巧。", "學校大樓以前是一家銀行。", "魚是健康飲食的重要部分。", "餐廳常常週一公休。"], ["✓ 前句介紹講師，這句說他們會教什麼，最連貫。", "✗ 大樓歷史和課程無關。", "✗ 健康飲食是一般常識，和招生無關。", "✗ 餐廳公休和課程無關。"]],
      [["早（副詞）", "比較早", "最早", "早 (n.)"]]] });

  P6.push({ title: "Memo", head: "To: Sales Team\nFrom: Michelle Grant, Sales Director\nSubject: New customer database",
    text: "Starting next week, we will switch to a new customer database. The new system will allow us to track orders more [1] and share information across departments. All of your current customer records [2] to the new system over the weekend. [3] Training sessions will be held on Monday and Tuesday afternoon. Please attend one of them, [4] you have used a similar system before.",
    qs: [
      ["pos", ["accurately", "accurate", "accuracy", "accurateness"], 0, "修飾動詞 track 用副詞 accurately。"],
      ["voice", ["will be transferred", "will transfer", "transferring", "have transferred"], 0, "紀錄是「被轉移」的，週末才進行，用未來被動。"],
      ["context", ["You will not need to enter any data yourself.", "Our sales grew by ten percent last year.", "The old database was installed in 2015.", "Many customers prefer to order by phone."], 0, "前句說紀錄會自動轉移，接著說你不用自己輸入，最連貫。"],
      ["conj", ["even if", "so that", "because", "in order"], 0, "即使用過類似系統，也請參加訓練，用 even if。"]
    ] });
  ZH6.push({ t: "從下週開始，我們會改用新的客戶資料庫。新系統能讓我們更準確地追蹤訂單，並在各部門之間分享資訊。你們目前所有的客戶紀錄會在週末轉到新系統，不需要自己輸入任何資料。訓練課程會在週一和週二下午舉行。即使你以前用過類似的系統，也請參加其中一場。",
    w: [["database", "資料庫"], ["track", "追蹤"], ["record", "紀錄"], ["transfer", "轉移"]],
    q: [[["準確地 (adv.)", "準確的 (adj.)", "準確性 (n.)", "準確（名詞）"]], [["將被轉移", "將轉移（主動）", "轉移中", "已轉移（主動）"]],
      [["你不需要自己輸入任何資料。", "我們去年業績成長了一成。", "舊資料庫是 2015 年裝的。", "很多顧客喜歡打電話訂購。"], ["✓ 前句說紀錄會自動轉移，接著說不用自己輸入，最自然。", "✗ 業績成長和換系統無關。", "✗ 舊系統安裝年份和這段的安排無關。", "✗ 顧客訂購習慣和換資料庫無關。"]],
      [["即使", "以便", "因為", "（需接 to）"]]] });

  P6.push({ title: "Notice", head: "Notice to Library Visitors",
    text: "Please note that the Central Library will be closed on Monday, November 11, for a staff training day. The book drop outside the main entrance will remain [1] for returns. Items returned on that day will be checked in the following morning, and no late fees will be [2]. [3] Our online catalog and e-book service will be available as usual. We apologize for any inconvenience and look forward to [4] you again on Tuesday.",
    qs: [
      ["vocab", ["available", "possible", "capable", "valuable"], 0, "還書箱仍「可以使用」，用 available。"],
      ["voice", ["charged", "charging", "charge", "charges"], 0, "罰款「被收取」，will be + 過去分詞 charged。"],
      ["context", ["Members may also renew their books online during the closure.", "The library was built more than a century ago.", "Staff training is held twice a year at many companies.", "Late fees help pay for new books."], 0, "前句講還書不會被罰，接著說閉館期間也能線上續借，同樣是方便讀者的安排。"],
      ["verbal", ["seeing", "see", "seen", "to see"], 0, "look forward to 的 to 是介系詞，後面接 V-ing。"]
    ] });
  ZH6.push({ t: "請注意，中央圖書館將在 11 月 11 日（週一）因員工訓練日休館。大門外的還書箱仍可使用。當天歸還的書會在隔天早上處理，不會收取逾期罰款。休館期間，會員也可以上網續借。我們的線上目錄和電子書服務照常提供。造成不便，敬請見諒，期待週二再見到您。",
    w: [["book drop", "還書箱"], ["check in", "辦理歸還"], ["catalog", "目錄"], ["closure", "關閉"]],
    q: [[["可使用的", "可能的", "有能力的", "有價值的"]], [["被收取（過去分詞）", "收取中", "收取（原形）", "收取（第三人稱）"]],
      [["休館期間，會員也可以上網續借。", "這座圖書館已有一百多年歷史。", "很多公司一年辦兩次員工訓練。", "逾期罰款可以用來買新書。"], ["✓ 都是在說明休館期間讀者還能怎麼處理借還書，最連貫。", "✗ 館史和休館通知無關。", "✗ 一般公司的訓練頻率和這則通知無關。", "✗ 前句才說不收罰款，這句講罰款用途反而離題。"]],
      [["見到（動名詞）", "見到（原形）", "見到（過去分詞）", "見到（不定詞）"]]] });

  /* ---------- Part 7（翻譯寫在題目後面，最後統一拆開） ---------- */
  const P7S = P7.length;
  P7.push({ title: "Notice", text: "ATTENTION: ALL TENANTS OF MAPLE TOWER\n\nThe building's parking garage will be repainted from Monday, August 4, to Thursday, August 7. During this time, the garage will be closed between 8:00 A.M. and 6:00 P.M. Tenants may park in the Elm Street public lot, which is a five-minute walk from the building. Parking fees there will be paid by the building management; simply show your tenant ID card to the attendant.\n\nVehicles left in the garage during work hours may be moved at the owner's expense. We appreciate your patience while we improve the building's facilities.",
    qs: [
      ["main", "What is the purpose of the notice?", ["To announce a temporary closure", "To introduce new parking fees", "To advertise a new building", "To request volunteers"], 0, "公告說停車場要重新粉刷，白天關閉，是在通知暫時關閉。", "這則公告的目的是什麼？", ["宣布暫時關閉", "公布新停車費", "宣傳新大樓", "徵求志工"], "The building's parking garage will be repainted"],
      ["detail", "How can tenants avoid paying for parking at the Elm Street lot?", ["By showing an ID card", "By arriving before 8:00 A.M.", "By parking for less than an hour", "By calling the management office"], 0, "出示住戶證，停車費由管理處付。", "住戶怎樣可以不用付 Elm 街停車場的費用？", ["出示住戶證", "早上 8 點前到", "停不到一小時", "打給管理處"], "simply show your tenant ID card to the attendant"],
      ["detail", "What might happen to cars left in the garage during the day?", ["They may be moved.", "They may be painted.", "They may receive a free wash.", "They may be locked inside."], 0, "施工時間留在車庫的車可能會被移走，費用由車主負擔。", "白天留在車庫的車可能會怎樣？", ["可能被移走。", "可能被漆到。", "可能免費洗車。", "可能被鎖在裡面。"], "Vehicles left in the garage during work hours may be moved at the owner's expense."]
    ] });
  ZH7.push({ t: "Maple 大樓全體住戶請注意\n\n大樓的停車場將在 8 月 4 日（週一）到 8 月 7 日（週四）重新粉刷。這段期間，停車場上午 8 點到下午 6 點關閉。住戶可以停在 Elm 街的公有停車場，從大樓走路五分鐘。那裡的停車費由大樓管理處支付，只要向管理員出示住戶證即可。\n\n施工時間留在停車場的車輛可能會被移走，費用由車主負擔。我們改善大樓設施期間，感謝您的耐心配合。",
    w: [["tenant", "住戶"], ["attendant", "管理員"], ["at one's expense", "由某人付費"], ["facilities", "設施"]], q: [] });

  P7.push({ title: "E-mail", text: "To: Liam O'Connor\nFrom: Priya Desai\nDate: February 14\nSubject: Thank you\n\nDear Liam,\n\nI wanted to thank you for your help with last week's product launch in Chicago. When our original venue canceled at the last minute, you found a new location within a single day. Many guests told me that the new venue was even better than the first one.\n\nI have already mentioned your excellent work to our department head, Ms. Fong, and I have recommended you for this year's Employee Excellence Award.\n\nWe are planning another launch in Toronto in May. Would you be willing to help organize that event as well? Please let me know by the end of the month.\n\nBest regards,\nPriya",
    qs: [
      ["main", "Why did Ms. Desai write the e-mail?", ["To thank a colleague for his work", "To complain about a venue", "To invite guests to a launch", "To announce a promotion"], 0, "信一開頭就說要謝謝他幫忙產品發表會。", "Desai 女士為什麼寫這封 e-mail？", ["感謝同事的付出", "抱怨場地", "邀請來賓參加發表會", "宣布升遷"], "I wanted to thank you for your help with last week's product launch in Chicago."],
      ["detail", "What problem did Mr. O'Connor solve?", ["He found a replacement venue.", "He fixed some equipment.", "He hired more staff.", "He reduced the event budget."], 0, "原本的場地臨時取消，他一天內找到新場地。", "O'Connor 先生解決了什麼問題？", ["他找到替代場地。", "他修好設備。", "他找了更多人手。", "他降低了活動預算。"], "you found a new location within a single day"],
      ["detail", "What has Ms. Desai done for Mr. O'Connor?", ["Recommended him for an award", "Given him a pay raise", "Promoted him to manager", "Sent him a gift"], 0, "她推薦他角逐年度優秀員工獎。", "Desai 女士為 O'Connor 先生做了什麼？", ["推薦他得獎", "幫他加薪", "升他為經理", "送他禮物"], "I have recommended you for this year's Employee Excellence Award"],
      ["detail", "What is Mr. O'Connor asked to do by the end of the month?", ["Respond to a request", "Book flights to Toronto", "Write a report", "Meet Ms. Fong"], 0, "請他月底前告訴她願不願意幫忙籌辦多倫多的活動。", "O'Connor 先生被請求在月底前做什麼？", ["回覆一項請求", "訂去多倫多的機票", "寫報告", "和 Fong 女士見面"], "Please let me know by the end of the month."]
    ] });
  ZH7.push({ t: "收件人：Liam O'Connor\n寄件人：Priya Desai\n日期：2 月 14 日\n主旨：謝謝你\n\nLiam 你好：\n\n我想謝謝你上週幫忙芝加哥的產品發表會。原本的場地在最後一刻取消時，你在一天之內就找到了新場地。很多來賓跟我說，新場地甚至比原本的更好。\n\n我已經向部門主管 Fong 女士提到你的優秀表現，也推薦你角逐今年的優秀員工獎。\n\n我們五月要在多倫多再辦一場發表會。你願意也幫忙籌辦那場活動嗎？請在月底前告訴我。\n\nPriya 敬上",
    w: [["product launch", "產品發表會"], ["venue", "場地"], ["at the last minute", "在最後一刻"], ["recommend", "推薦"]], q: [] });

  P7.push({ title: "Text message chain", text: "Grace Lin [8:41 A.M.]\nHi Sam, I'm stuck in traffic on the highway. There was an accident ahead.\n\nSam Ortiz [8:42 A.M.]\nOh no. The client meeting starts at 9:30. Do you think you'll make it?\n\nGrace Lin [8:44 A.M.]\nProbably not. Could you start without me? The slides are in the shared folder.\n\nSam Ortiz [8:45 A.M.]\nNo problem. I'll begin with the sales figures, and you can present the new designs when you arrive.\n\nGrace Lin [8:46 A.M.]\nPerfect. I'll text you when I'm close.",
    qs: [
      ["main", "Why does Ms. Lin contact Mr. Ortiz?", ["She will be late for a meeting.", "She lost some files.", "She wants to cancel an order.", "She needs directions."], 0, "她塞在路上，可能趕不上九點半的客戶會議。", "Lin 女士為什麼聯絡 Ortiz 先生？", ["她開會會遲到。", "她弄丟了檔案。", "她想取消訂單。", "她需要問路。"], "I'm stuck in traffic on the highway."],
      ["intent", "At 8:45 A.M., what does Mr. Ortiz mean when he writes, \"No problem\"?", ["He agrees to begin the meeting.", "He has finished the slides.", "He knows a faster route.", "He will call the client."], 0, "Lin 問他能不能先開始，他回 No problem＝沒問題，表示同意先開場。", "8:45 Ortiz 先生寫「No problem」是什麼意思？", ["他同意先開始會議。", "他做完投影片了。", "他知道更快的路。", "他會打給客戶。"], "Could you start without me?"],
      ["detail", "What will Ms. Lin present?", ["New designs", "Sales figures", "A budget", "A contract"], 0, "Ortiz 先講業績數字，Lin 到了再介紹新設計。", "Lin 女士會報告什麼？", ["新設計", "業績數字", "預算", "合約"], "you can present the new designs when you arrive"]
    ] });
  ZH7.push({ t: "Grace Lin［上午 8:41］\n嗨 Sam，我塞在高速公路上，前面發生車禍。\n\nSam Ortiz［上午 8:42］\n糟糕。客戶會議九點半開始，你覺得趕得上嗎？\n\nGrace Lin［上午 8:44］\n大概趕不上。你可以先開始嗎？投影片在共用資料夾裡。\n\nSam Ortiz［上午 8:45］\n沒問題。我先講業績數字，你到了再介紹新設計。\n\nGrace Lin［上午 8:46］\n太好了。快到的時候我傳訊息給你。",
    w: [["stuck in traffic", "塞車"], ["make it", "趕上"], ["shared folder", "共用資料夾"]], q: [] });

  P7.push({ title: "Article", text: "WESTPORT — Bloom Coffee, a local café chain, announced on Monday that it will open five new locations across the region over the next year. The company, which started as a single coffee cart at the Westport train station in 2016, now operates twelve cafés.\n\nFounder Rosa Medina said the expansion was made possible by strong sales of the company's packaged coffee beans, which are now sold in more than 200 grocery stores. \"Customers who discovered our beans at the supermarket started asking us to open cafés in their neighborhoods,\" she explained.\n\nEach new café will hire about fifteen employees. Bloom Coffee will hold a job fair at its main office on Pine Street on April 3.",
    qs: [
      ["main", "What is the article mainly about?", ["A company's plan to expand", "The opening of a train station", "A new grocery store chain", "A coffee-making competition"], 0, "整篇在講 Bloom Coffee 要新開五家店。", "這篇文章主要在講什麼？", ["一家公司的擴張計畫", "火車站啟用", "新的連鎖超市", "咖啡製作比賽"], "it will open five new locations across the region over the next year"],
      ["detail", "How did Bloom Coffee begin?", ["As a coffee cart", "As a grocery store", "As a bakery", "As an online shop"], 0, "2016 年從火車站的一台咖啡推車起家。", "Bloom Coffee 是怎麼起家的？", ["一台咖啡推車", "一家雜貨店", "一家麵包店", "一家網店"], "started as a single coffee cart at the Westport train station in 2016"],
      ["infer", "What is suggested about the company's packaged coffee beans?", ["They helped increase demand for new cafés.", "They are sold only at the cafés.", "They are imported from Westport.", "They will no longer be produced."], 0, "顧客在超市買到咖啡豆後，開始要求在自家附近開店，可推論咖啡豆帶動了開新店的需求。", "關於公司的包裝咖啡豆，文中暗示什麼？", ["帶動了開新店的需求。", "只在咖啡店賣。", "從 Westport 進口。", "將停產。"], "Customers who discovered our beans at the supermarket started asking us to open cafés in their neighborhoods"],
      ["detail", "What will happen on April 3?", ["A hiring event will be held.", "A new café will open.", "Ms. Medina will retire.", "The company will move its office."], 0, "4 月 3 日在總部辦徵才博覽會。", "4 月 3 日會發生什麼事？", ["舉辦徵才活動。", "新咖啡店開幕。", "Medina 女士退休。", "公司搬辦公室。"], "Bloom Coffee will hold a job fair at its main office on Pine Street on April 3."]
    ] });
  ZH7.push({ t: "WESTPORT 報導 — 在地連鎖咖啡店 Bloom Coffee 週一宣布，明年將在本區新開五家分店。這家公司 2016 年從 Westport 火車站的一台咖啡推車起家，現在經營十二家咖啡店。\n\n創辦人 Rosa Medina 表示，這次擴張要歸功於公司包裝咖啡豆的強勁銷售，目前在超過 200 家超市販售。「在超市發現我們咖啡豆的顧客，開始要求我們在他們的社區開店，」她解釋。\n\n每家新店將雇用大約十五名員工。Bloom Coffee 將於 4 月 3 日在 Pine 街的總部舉辦徵才博覽會。",
    w: [["chain", "連鎖店"], ["expansion", "擴張"], ["packaged", "包裝好的"], ["job fair", "徵才博覽會"]], q: [] });

  P7.push({ title: "Invoice + E-mail", text: "PASSAGE 1 — Invoice\n\nPrintPro Services — Invoice #4472\nCustomer: Cedar Law Group\nDate: October 2\n\nBusiness cards (500) | $60\nLetterhead paper (1,000 sheets) | $120\nBrochures (300) | $270\nDelivery | $15\nTotal: $465\n\nPayment is due within 30 days. Customers who pay within 10 days receive a 5 percent discount.\n\nPASSAGE 2 — E-mail\n\nTo: billing@printpro.com\nFrom: Hannah Reyes, Cedar Law Group\nDate: October 6\nSubject: Invoice #4472\n\nHello,\n\nThank you for the quick delivery of our order. Everything looks great. However, I noticed that we were charged for 300 brochures, but we ordered and received only 200. Could you please send a corrected invoice? I would like to pay this week so that we can receive the early payment discount.\n\nBest,\nHannah Reyes",
    qs: [
      ["main", "Why did Ms. Reyes write the e-mail?", ["To point out a billing error", "To place a new order", "To complain about a late delivery", "To cancel an order"], 0, "她發現小冊子數量算錯，請對方寄更正後的發票。", "Reyes 女士為什麼寫這封 e-mail？", ["指出帳單錯誤", "下新訂單", "抱怨送貨延誤", "取消訂單"], "we were charged for 300 brochures, but we ordered and received only 200"],
      ["detail", "Which item was billed incorrectly?", ["Brochures", "Business cards", "Letterhead paper", "Delivery"], 0, "小冊子收了 300 份的錢，實際只有 200 份。", "哪一項的帳算錯了？", ["小冊子", "名片", "信紙", "運費"], "Brochures (300) | $270"],
      ["infer", "Why does Ms. Reyes want to pay this week?", ["To receive a discount", "To avoid a late fee", "To get faster delivery", "To place another order"], 0, "雙篇比對：10 天內付款打九五折，她 10 月 6 日寫信，本週付款就能拿到早付優惠。", "Reyes 女士為什麼想這週付款？", ["拿到折扣", "避免滯納金", "更快送貨", "再下一筆訂單"], "Customers who pay within 10 days receive a 5 percent discount."],
      ["detail", "What does Ms. Reyes say about the order?", ["She is satisfied with the products.", "Some items were damaged.", "It arrived late.", "It was sent to the wrong office."], 0, "她說東西都很好，送得也快。", "關於訂單，Reyes 女士說了什麼？", ["她對產品很滿意。", "有些東西壞了。", "送得太晚。", "送錯辦公室。"], "Everything looks great."]
    ] });
  ZH7.push({ t: "第 1 篇：發票\n\nPrintPro 印刷服務 — 發票 #4472\n客戶：Cedar 法律事務所\n日期：10 月 2 日\n\n名片（500 張）| 60 美元\n信紙（1,000 張）| 120 美元\n小冊子（300 份）| 270 美元\n運費 | 15 美元\n總計：465 美元\n\n請於 30 天內付款。10 天內付款的客戶享九五折。\n\n第 2 篇：e-mail\n\n收件人：billing@printpro.com\n寄件人：Cedar 法律事務所 Hannah Reyes\n日期：10 月 6 日\n主旨：發票 #4472\n\n您好：\n\n謝謝你們這麼快就送來我們的訂單，東西都很好。不過我注意到，我們被收了 300 份小冊子的錢，但我們訂的和收到的都只有 200 份。可以請您寄一份更正後的發票嗎？我想這週付款，這樣就能拿到提早付款的折扣。\n\nHannah Reyes",
    w: [["invoice", "發票；請款單"], ["letterhead", "印有抬頭的信紙"], ["due", "到期的"], ["charge", "收費"]], q: [] });

  P7.push({ title: "Web page + Form + E-mail", text: "PASSAGE 1 — Web page\n\nGreenway Bike Rentals\n\nExplore the city on two wheels! Our bikes are available by the hour or by the day.\n\nStandard bike: $8 per hour / $30 per day\nElectric bike: $15 per hour / $55 per day\n\nHelmets and locks are included free of charge. Groups of six or more should reserve at least two days in advance. All riders must be at least 16 years old.\n\nPASSAGE 2 — Reservation form\n\nName: Kenta Mori\nDate of rental: June 14\nNumber of bikes: 7 electric bikes\nRental period: Full day\nNotes: Company team-building event\n\nPASSAGE 3 — E-mail\n\nTo: Kenta Mori\nFrom: Greenway Bike Rentals\nDate: June 13\nSubject: Your reservation\n\nDear Mr. Mori,\n\nThank you for your reservation for June 14. Unfortunately, we have only five electric bikes available on that day because two are being repaired. We can provide two standard bikes instead and will charge you the standard bike rate for them. Alternatively, you could move your reservation to June 15, when all seven electric bikes will be available. Please let us know which option you prefer.\n\nGreenway Bike Rentals",
    qs: [
      ["main", "What is the purpose of the e-mail?", ["To explain a problem with a reservation", "To confirm a payment", "To advertise a new service", "To request feedback"], 0, "電動車只剩五台，信中說明問題並提出兩個解決方案。", "這封 e-mail 的目的是什麼？", ["說明預約有問題", "確認付款", "宣傳新服務", "徵求意見"], "Unfortunately, we have only five electric bikes available on that day"],
      ["detail", "What is included with each rental at no extra cost?", ["A helmet", "A city map", "A water bottle", "A tour guide"], 0, "安全帽和鎖免費附上。", "每次租車免費附什麼？", ["安全帽", "城市地圖", "水壺", "導遊"], "Helmets and locks are included free of charge."],
      ["infer","If Mr. Mori keeps the June 14 date, how much will he most likely pay for each standard bike?",["$30","$8","$15","$55"],0,"三篇比對：他租一整天，換成一般自行車就按一般車價格收費，一天 30 美元。","如果森先生維持 6 月 14 日，每台一般自行車他最可能付多少錢？",["30 美元","8 美元","15 美元","55 美元"],"Standard bike: $8 per hour / $30 per day"],
      ["detail", "Why are some electric bikes unavailable?", ["They are being repaired.", "They were rented by another group.", "They were sold.", "They are being delivered."], 0, "兩台在維修。", "為什麼有些電動車不能租？", ["正在維修。", "被別的團體租走了。", "賣掉了。", "正在運送中。"], "because two are being repaired"],
      ["detail", "What is one option offered to Mr. Mori?", ["Changing the date of his rental", "Getting a full refund", "Renting bikes from another shop", "Receiving free electric bikes"], 0, "他可以改到 6 月 15 日，那天七台電動車都有。", "Mori 先生可以選哪一個方案？", ["改租車日期", "全額退款", "向別家租車", "免費使用電動車"], "you could move your reservation to June 15"]
    ] });
  ZH7.push({ t: "第 1 篇：網頁\n\nGreenway 自行車出租\n\n騎單車探索城市！我們的車可以按小時或按天租。\n\n一般自行車：每小時 8 美元／每天 30 美元\n電動自行車：每小時 15 美元／每天 55 美元\n\n免費附安全帽和鎖。六人以上的團體請至少提前兩天預約。所有騎士必須年滿 16 歲。\n\n第 2 篇：預約單\n\n姓名：森健太\n租車日期：6 月 14 日\n車輛數：電動自行車 7 台\n租用時間：一整天\n備註：公司團隊建立活動\n\n第 3 篇：e-mail\n\n收件人：森健太\n寄件人：Greenway 自行車出租\n日期：6 月 13 日\n主旨：您的預約\n\n森先生您好：\n\n感謝您預約 6 月 14 日。很抱歉，當天我們只有五台電動自行車可以出租，因為有兩台正在維修。我們可以改提供兩台一般自行車，並以一般自行車的價格計費。或者，您可以把預約改到 6 月 15 日，那天七台電動車都可以租。請告訴我們您比較想要哪個方案。\n\nGreenway 自行車出租",
    w: [["rental", "租用"], ["free of charge", "免費"], ["in advance", "事先"], ["alternatively", "或者"]], q: [] });

  for (let i = P7S; i < P7.length; i++) {
    ZH7[i].q = P7[i].qs.map(r => [r[5], r[6], r[7]]);
    P7[i].qs = P7[i].qs.map(r => r.slice(0, 5));
  }
})();
