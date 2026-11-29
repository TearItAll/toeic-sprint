/* 模考專用題庫（2026.11）：三份固定的模考卷，每份約 60 題，題型比例同迷你模考。
   這些題目只出現在模考，每日練習、分 Part 練習、技能專項都抽不到，第一次作答一定是新題，估分才準。
   載入時接在 P2／P34／P5／P6／P7 後面，MOCK_FORMS 記下每份卷子用到的位置；主程式會把這些題目標成 mock。
   p2：[題目, [三個回答], 正解, 詳解, 題目中文, [回答中文]]
   p5：[技能, 題幹, [選項], 正解, 詳解, 整句翻譯, [選項中文], [[單字, 中文]]]
   p6：[題組（格式同 P6）, 翻譯（格式同 ZH6）]
   p7：[題組（題目後面附 [題目中文, 選項中文, 原文線索]）, { t: 全文翻譯, w: 單字 }] */
(function () {
  window.MOCK_FORMS = [];
  const form = (title, d) => {
    const f = { title, p2: [], p34: [], p5: [], p6: [], p7: [] };
    d.p2.forEach(r => { f.p2.push(P2.length); P2.push(r.slice(0, 4)); ZH2.push([r[4], r[5]]); });
    d.p34.forEach(s => { f.p34.push(P34.length); P34.push(s); });
    d.p5.forEach(r => { f.p5.push(P5.length); P5.push(r.slice(0, 5)); ZH5.push([r[5], r[6], r[7] || []]); });
    d.p6.forEach(([s, z]) => { f.p6.push(P6.length); P6.push(s); ZH6.push(z); });
    d.p7.forEach(([s, z]) => { f.p7.push(P7.length); z.q = s.qs.map(r => [r[5], r[6], r[7]]); s.qs = s.qs.map(r => r.slice(0, 5)); P7.push(s); ZH7.push(z); });
    MOCK_FORMS.push(f);
  };

  /* ==================== 模考 1 ==================== */
  form("模考 1", {
    p2: [
      ["Where's the nearest post office?", ["There's one next to the bank.", "I'll post it online.", "At nine thirty."], 0, "Where 問地點。「There's one next to the bank.」直接說在銀行旁邊。「I'll post it online.」用 post 的另一個意思（貼文）當陷阱。「At nine thirty.」答時間。", "最近的郵局在哪裡？", ["銀行旁邊就有一間。", "我會貼到網路上。", "九點半。"]],
      ["When did you submit the expense report?", ["Right after lunch.", "About two hundred dollars.", "To the accounting office."], 0, "When 問時間。「Right after lunch.」直接回答午餐後。「About two hundred dollars.」用 expense 聯想到金額當陷阱。「To the accounting office.」答交給誰，不是什麼時候。", "你什麼時候交費用報告的？", ["午餐後馬上交的。", "大約兩百美元。", "交給會計室。"]],
      ["Who's responsible for ordering office supplies?", ["Talk to Janet at the front desk.", "Yes, we need more paper.", "In the supply closet."], 0, "Who 問負責人。「Talk to Janet at the front desk.」叫對方去找櫃檯的 Janet，等於指出負責人。「Yes, we need more paper.」Wh 問句不能用 Yes 回答。「In the supply closet.」重複 supply，答地點。", "誰負責訂辦公用品？", ["去問櫃檯的 Janet。", "對，我們需要更多紙。", "在用品櫃裡。"]],
      ["Why are the lights off in the conference room?", ["The meeting was canceled.", "Turn them off, please.", "It's a large room."], 0, "Why 問原因。「The meeting was canceled.」會議取消了，所以沒開燈，回答了原因。「Turn them off, please.」重複 off，而且燈本來就是關的。「It's a large room.」重複 room，講房間大小。", "會議室的燈為什麼是關的？", ["會議取消了。", "請把它們關掉。", "那間很大。"]],
      ["Would you like to join us for dinner tonight?", ["I'd love to, but I have plans.", "Yes, it was delicious.", "A table for four."], 0, "邀約。「I'd love to, but I have plans.」客氣地婉拒，是自然回應。「Yes, it was delicious.」用過去式評論食物，時態和內容都不對。「A table for four.」用 dinner 聯想到訂位當陷阱。", "今晚要和我們一起吃晚餐嗎？", ["很想去，但我已經有安排了。", "對，很好吃。", "四人桌。"]],
      ["Isn't the store closed on Sundays?", ["Not during the holiday season.", "Yes, it's close to my house.", "Some new clothes."], 0, "否定問句問店是不是週日不開。「Not during the holiday season.」說節慶期間週日有開，回答了問題。「Yes, it's close to my house.」用 close 的另一個意思（靠近）當陷阱。「Some new clothes.」用 clothes 和 closed 發音相近當陷阱。", "這家店週日不是不開嗎？", ["節慶期間有開。", "對，它離我家很近。", "一些新衣服。"]],
      ["Do you want the blue folder or the red one?", ["Whichever is cheaper.", "Yes, I want one.", "I read it yesterday."], 0, "選擇問句。「Whichever is cheaper.」說哪個便宜就要哪個，是選擇問句的常見正解。「Yes, I want one.」選擇問句不能用 Yes 回答。「I read it yesterday.」用 read 和 red 同音當陷阱。", "你要藍色資料夾還是紅色的？", ["哪個比較便宜就要哪個。", "對，我要一個。", "我昨天讀過了。"]],
      ["The quarterly meeting has been moved to Thursday.", ["Then I'll need to change my flight.", "About the quarterly budget.", "He moved last month."], 0, "直述句告知會議改期。「Then I'll need to change my flight.」說那要改機票，是合理的反應。「About the quarterly budget.」重複 quarterly，像在回答會議主題。「He moved last month.」用 move 的另一個意思（搬家）當陷阱。", "季度會議改到週四了。", ["那我得改機票了。", "關於季度預算。", "他上個月搬家了。"]],
      ["How long does it take to get to the airport?", ["It depends on the traffic.", "It's a long flight.", "Terminal B."], 0, "How long 問需要多久。「It depends on the traffic.」說要看交通狀況，是常見的間接回答。「It's a long flight.」重複 long，講的是飛行時間長。「Terminal B.」用 airport 聯想到航廈當陷阱。", "到機場要多久？", ["要看交通狀況。", "那是長途飛行。", "B 航廈。"]],
      ["Could you show me how to use the new scanner?", ["Sure, I have a few minutes now.", "It was a great show.", "A new scanner."], 0, "請求幫忙。「Sure, I have a few minutes now.」答應並說現在有空。「It was a great show.」用 show 的另一個意思（表演）當陷阱。「A new scanner.」只重複原句的字。", "你可以教我怎麼用新的掃描機嗎？", ["當然，我現在有幾分鐘。", "那場表演很棒。", "一台新的掃描機。"]]
    ],
    p34: [
      { part: 3, title: "Conversation · Hotel booking", lines: [
        ["W", "Hi, I'd like to book a room for three nights, starting on the twelfth. Do you have anything available?", "你好，我想訂三晚的房間，從十二號開始。還有空房嗎？"],
        ["M", "Let me check. We have a standard room with a city view, or a larger suite on the top floor.", "我查一下。我們有一間看得到市景的標準房，或頂樓一間比較大的套房。"],
        ["W", "The standard room is fine. I'm here for a conference, so I'll mostly be out during the day. Is breakfast included?", "標準房就可以了。我是來開會的，白天大多不在。有含早餐嗎？"],
        ["M", "It is. And since you're attending a conference, you might want our shuttle. It goes to the convention center every half hour.", "有含。既然您要參加會議，可能會需要我們的接駁車，每半小時一班開往會議中心。"]],
        qs: [
          ["lmain", "Why is the woman calling?", ["To make a reservation", "To cancel a booking", "To complain about a room", "To ask for directions"], 0, "她一開始就說想訂三晚的房間。", "女士為什麼打電話？", ["訂房", "取消訂房", "抱怨房間", "問路"], "I'd like to book a room for three nights"],
          ["ldetail", "Why is the woman visiting the city?", ["To attend a conference", "To visit relatives", "To go sightseeing", "To interview for a job"], 0, "她說自己是來開會的。", "女士為什麼來這個城市？", ["參加會議", "探望親戚", "觀光", "面試"], "I'm here for a conference"],
          ["ldetail", "What does the man suggest?", ["Using a shuttle service", "Upgrading to a suite", "Arriving a day early", "Eating at a nearby café"], 0, "他建議她搭飯店往會議中心的接駁車。", "男士建議什麼？", ["搭接駁車", "升級成套房", "提早一天到", "去附近的咖啡廳吃飯"], "you might want our shuttle"]
        ] },
      { part: 3, title: "Conversation · Late report", lines: [
        ["M", "Sarah, have you finished the sales report for the regional managers? They're expecting it this afternoon.", "Sarah，給區經理的業績報告完成了嗎？他們今天下午要看。"],
        ["W", "Almost. I'm still waiting for the figures from the Boston office. They said they'd send them by noon.", "快好了。我還在等波士頓辦公室的數字，他們說中午前會寄來。"],
        ["M", "It's already one o'clock. I'll call their manager and find out what's happening.", "已經一點了。我打給他們經理問問看怎麼回事。"],
        ["W", "Thanks. If I get the numbers in the next hour, I can still send the report out before four.", "謝謝。如果一小時內拿到數字，我還是能在四點前把報告寄出去。"]],
        qs: [
          ["ldetail", "What is the woman waiting for?", ["Information from another office", "Approval from a manager", "A new computer", "A meeting room"], 0, "她在等波士頓辦公室的數字。", "女士在等什麼？", ["另一個辦公室的資料", "經理的核准", "一台新電腦", "一間會議室"], "I'm still waiting for the figures from the Boston office"],
          ["linfer", "What does the man imply when he says, \"It's already one o'clock\"?", ["A deadline has been missed.", "He is hungry.", "The meeting will start soon.", "He needs to leave early."], 0, "對方說中午前會寄，現在已經一點了，暗示對方已經遲了。", "男士說「已經一點了」，暗示什麼？", ["已經過了期限。", "他餓了。", "會議快開始了。", "他得早點走。"], "They said they'd send them by noon."],
          ["ldetail", "What will the man do next?", ["Contact a manager", "Write the report himself", "Reschedule a meeting", "Visit the Boston office"], 0, "他說要打給波士頓那邊的經理。", "男士接下來會做什麼？", ["聯絡一位經理", "自己寫報告", "改開會時間", "去波士頓辦公室"], "I'll call their manager and find out what's happening."]
        ] },
      { part: 4, title: "Talk · Store announcement", lines: [
        ["N", "Attention, shoppers. Thank you for shopping at Greenway Market. For the next two hours, all fresh fruit in our produce section is twenty percent off. Also, our bakery has just taken a fresh batch of bread out of the oven. Please note that the store will close early today, at six o'clock, because of the holiday. We'll return to our regular hours tomorrow.", "各位顧客請注意。感謝您光臨 Greenway 超市。接下來兩小時，蔬果區所有新鮮水果打八折。另外，我們的麵包坊剛出爐一批新鮮麵包。請注意，因為假日，本店今天會提早在六點打烊，明天恢復正常營業時間。"]],
        qs: [
          ["lmain", "Where is the announcement being made?", ["At a grocery store", "At a restaurant", "At a train station", "At a bakery school"], 0, "Greenway Market 是超市，又提到蔬果區和麵包坊。", "這則廣播在哪裡播放？", ["超市", "餐廳", "火車站", "烘焙學校"], "Thank you for shopping at Greenway Market."],
          ["ldetail", "What is on sale?", ["Fruit", "Bread", "Vegetables", "Flowers"], 0, "蔬果區的新鮮水果打八折。麵包只說剛出爐，沒有打折。", "什麼在特價？", ["水果", "麵包", "蔬菜", "花"], "all fresh fruit in our produce section is twenty percent off"],
          ["ldetail", "Why will the store close early?", ["Because of a holiday", "Because of a staff meeting", "Because of repairs", "Because of bad weather"], 0, "因為假日，今天六點就打烊。", "這家店為什麼提早打烊？", ["因為假日", "因為員工會議", "因為維修", "因為天氣不好"], "the store will close early today, at six o'clock, because of the holiday"]
        ] }
    ],
    p5: [
      ["pos", "The new manager made several ------- changes to the hiring process.", ["significant", "significance", "significantly", "signify"], 0, "形容詞 several 和名詞 changes 之間要放形容詞 significant。", "新經理對招募流程做了幾項重大改變。", ["重大的 (adj.)", "重要性 (n.)", "顯著地 (adv.)", "表示 (v.)"], [["hiring process", "招募流程"]]],
      ["tense", "Ms. Ortiz ------- the presentation by the time the clients arrive tomorrow.", ["will have finished", "has finished", "finished", "finishes"], 0, "by the time + 未來事件，表示在那之前會已完成，用未來完成式。", "明天客戶到之前，Ortiz 女士會已經準備好簡報。", ["將已完成", "已完成", "完成了", "完成（現在式）"], []],
      ["verbal", "The company plans ------- a new branch in Singapore next year.", ["to open", "opening", "opened", "open"], 0, "plan to V＝計畫做某事。", "公司計畫明年在新加坡開分公司。", ["開設（不定詞）", "開設（動名詞）", "開設（過去式）", "開設（原形）"], [["branch", "分公司"]]],
      ["prep", "All employees must wear their ID badges ------- the building.", ["inside", "among", "between", "onto"], 0, "inside the building＝在大樓裡。among 和 between 用在一群人或兩者之間。", "所有員工在大樓內都必須配戴識別證。", ["在……裡面", "在……之中（三者以上）", "在……之間（兩者）", "到……上面"], [["ID badge", "識別證"]]],
      ["vocab", "The hotel received excellent ------- from guests for its friendly service.", ["reviews", "views", "previews", "interviews"], 0, "receive excellent reviews＝獲得極佳評價。", "這家飯店因服務親切，獲得房客極佳的評價。", ["評價", "景色；看法", "預告", "面試"], []],
      ["conj", "------- Mr. Choi was on vacation, his assistant handled all of his calls.", ["While", "During", "Despite", "Unless"], 0, "空格後是子句，要用連接詞；while＝當……的時候。during 和 despite 是介系詞。", "Choi 先生休假期間，他的助理處理了所有來電。", ["當……時（連接詞）", "在……期間（介系詞）", "儘管（介系詞）", "除非"], []],
      ["voice", "The results of the survey ------- at next week's board meeting.", ["will be announced", "will announce", "announcing", "have announced"], 0, "結果是「被宣布」的，用被動；next week 是未來，用 will be announced。", "調查結果將在下週的董事會上公布。", ["將被宣布", "將宣布（主動）", "宣布中", "已宣布（主動）"], [["survey", "調查"]]],
      ["pron", "Mr. Jenkins asked that all questions be sent directly to ------- .", ["him", "his", "he", "himself"], 0, "介系詞 to 後面接受格 him。", "Jenkins 先生要求所有問題直接寄給他。", ["他（受格）", "他的", "他（主格）", "他自己"], []],
      ["vocab", "Please ------- your seat belts until the plane has come to a complete stop.", ["keep", "hold", "fasten", "remain"], 2, "fasten your seat belts＝繫好安全帶。keep 要搭配 fastened，hold 和 remain 語意不合。", "飛機完全停止前，請繫好安全帶。", ["保持", "握住", "繫緊", "保持（不及物）"], [["come to a complete stop", "完全停止"]]],
      ["agree", "The list of approved vendors ------- updated every six months.", ["is", "are", "were", "have been"], 0, "主詞是 The list（單數），of approved vendors 只是修飾，動詞用 is。", "核准廠商名單每六個月更新一次。", ["是（單數）", "是（複數）", "是（複數過去式）", "已經（複數）"], [["vendor", "廠商"]]],
      ["rel", "The report ------- you requested is attached to this e-mail.", ["that", "who", "what", "whose"], 0, "先行詞是物（report），在子句中當受詞，用 that 或 which。", "您要的報告附在這封 e-mail 裡。", ["（指物）", "（指人）", "……的東西", "……的"], [["attach", "附加"]]],
      ["comp", "The second proposal is ------- than the first one.", ["more detailed", "most detailed", "detailed", "detail"], 0, "than 前面用比較級 more detailed。", "第二份提案比第一份詳細。", ["比較詳細", "最詳細", "詳細的", "細節"], []],
      ["vocab", "The factory has ------- its production to meet the growing demand.", ["increased", "raised up", "grown up", "expanded on"], 0, "increase production＝提高產量。raise up、grow up、expand on 都不能接 production 表達增產。", "工廠提高了產量以滿足增加的需求。", ["增加", "舉起", "長大", "詳述"], [["demand", "需求"]]],
      ["pos", "Ms. Lee handled the client's complaint very ------- .", ["professionally", "professional", "profession", "professionals"], 0, "修飾動詞 handled 要用副詞 professionally。", "Lee 女士非常專業地處理了客戶的抱怨。", ["專業地 (adv.)", "專業的 (adj.)", "職業 (n.)", "專業人士 (n.)"], [["complaint", "抱怨"]]],
      ["verbal", "We are considering ------- our office hours during the summer.", ["changing", "to change", "change", "changed"], 0, "consider 後面接動名詞：consider V-ing。", "我們正在考慮夏天調整辦公時間。", ["改變（動名詞）", "改變（不定詞）", "改變（原形）", "改變（過去式）"], []],
      ["conj", "The package will arrive on Monday ------- Tuesday, depending on the weather.", ["or", "but", "so", "nor"], 0, "週一或週二，表示二選一用 or。", "包裹會在週一或週二送達，要看天氣。", ["或", "但是", "所以", "也不"], [["depending on", "取決於"]]],
      ["vocab", "Our company offers a ------- salary and excellent benefits.", ["competitive", "competing", "competition", "compete"], 0, "competitive salary＝有競爭力的薪水，固定搭配。competing 是「互相競爭中的」。", "我們公司提供有競爭力的薪資和優渥的福利。", ["有競爭力的", "競爭中的", "競爭 (n.)", "競爭 (v.)"], [["benefits", "福利"]]],
      ["prep", "The seminar will be held ------- 2:00 P.M. and 4:00 P.M.", ["between", "among", "from", "during"], 0, "between A and B＝在 A 和 B 之間。from 要搭配 to。", "研討會在下午兩點到四點之間舉行。", ["在……之間", "在……之中", "從（需搭配 to）", "在……期間"], []],
      ["tense", "Since joining the company, Mr. Ito ------- three major awards.", ["has won", "won", "wins", "is winning"], 0, "Since + 過去時間點，到現在為止，用現在完成式。", "伊藤先生進公司以來，已經得過三個大獎。", ["已經贏得", "贏得（過去式）", "贏得（現在式）", "正在贏得"], [["award", "獎項"]]],
      ["vocab", "The museum's new exhibit has attracted a large number of ------- .", ["visitors", "visits", "visiting", "visited"], 0, "a large number of + 可數複數名詞；吸引的是「參觀者」visitors。", "博物館的新展覽吸引了大批參觀者。", ["參觀者", "參觀（次數）", "參觀中", "參觀過的"], [["exhibit", "展覽"], ["attract", "吸引"]]]
    ],
    p6: [
      [{ title: "E-mail", head: "To: Jordan Blake\nFrom: Westfield Fitness\nSubject: Your membership",
        text: "Dear Mr. Blake,\n\nThank you for being a member of Westfield Fitness. Your annual membership will [1] on March 31. To continue enjoying our facilities, please renew before that date. Members who renew early will receive a free personal training session. [2] You can renew online, by phone, or at the front desk, [3] option is most convenient for you. If you have any questions about your membership, please [4] to contact us.\n\nWestfield Fitness",
        qs: [
          ["vocab", ["expire", "inspire", "retire", "require"], 0, "會員資格「到期」用 expire。"],
          ["context", ["This offer is available until March 15.", "Our swimming pool is closed for repairs.", "Many members prefer morning classes.", "Our gym first opened in 1998."], 0, "前句提到提早續約送一堂課，這句說明優惠期限，最連貫。"],
          ["conj", ["Whichever", "Whenever", "Wherever", "Whoever"], 0, "空格後是 option is most convenient，需要「無論哪一個」：Whichever option is most convenient。"],
          ["vocab", ["do not hesitate", "do not stop", "do not wait", "do not delay"], 0, "please do not hesitate to contact us＝有問題請隨時聯絡我們，書信固定用語。"]
        ] },
       { t: "Blake 先生您好：\n\n感謝您成為 Westfield 健身房的會員。您的年度會員將於 3 月 31 日到期。若想繼續使用我們的設施，請在那之前續約。提早續約的會員可以獲得一堂免費的個人教練課。這項優惠到 3 月 15 日為止。您可以線上、電話或在櫃檯續約，選您最方便的方式即可。如果對會員資格有任何問題，請隨時與我們聯絡。\n\nWestfield 健身房",
         w: [["membership", "會員資格"], ["renew", "續約"], ["facilities", "設施"], ["hesitate", "猶豫"]],
         q: [[["到期", "激勵", "退休", "需要"]],
           [["這項優惠到 3 月 15 日為止。", "我們的游泳池正在維修。", "很多會員喜歡早上的課。", "我們的健身房於 1998 年開幕。"], ["✓ 前句講提早續約有優惠，這句接著說優惠期限，最自然。", "✗ 游泳池維修和續約無關。", "✗ 上課時間偏好和續約無關。", "✗ 開幕年份和續約無關。"]],
           [["無論哪一個", "無論何時", "無論哪裡", "無論誰"]], [["請不要猶豫（隨時）", "請不要停止", "請不要等待", "請不要延遲"]]] }],
      [{ title: "Notice", head: "Notice to All Employees",
        text: "The company cafeteria will be closed from June 3 to June 14 for renovations. During this period, employees can buy sandwiches and drinks from a temporary food cart [1] in the main lobby. [2], several restaurants near the office have agreed to offer a 10 percent discount to employees who show their ID badges. [3] The renovated cafeteria will feature a larger seating area and a new salad bar. We apologize for the [4] and thank you for your patience.",
        qs: [
          ["verbal", ["located", "locating", "locate", "location"], 0, "推車「被設置」在大廳，用過去分詞 located 修飾 cart。"],
          ["conj", ["In addition", "However", "Instead", "Otherwise"], 0, "前面說有餐車，這裡再補充附近餐廳打折，用 In addition（此外）。"],
          ["context", ["A list of these restaurants is posted on the bulletin board.", "The cafeteria has served employees for ten years.", "Lunch breaks will be shortened to thirty minutes.", "Food carts are popular in many cities."], 0, "前句提到附近餐廳有優惠，這句接著說名單貼在公告欄，最連貫。"],
          ["vocab", ["inconvenience", "inconvenient", "convenience", "convenient"], 0, "the 後面要接名詞；為造成的「不便」致歉用 inconvenience。"]
        ] },
       { t: "公司餐廳將於 6 月 3 日至 6 月 14 日關閉整修。這段期間，員工可以到設在大廳的臨時餐車購買三明治和飲料。此外，辦公室附近幾家餐廳同意，員工出示識別證可享九折。這些餐廳的名單貼在公告欄上。整修後的餐廳會有更大的座位區和新的沙拉吧。造成不便，敬請見諒，謝謝大家耐心配合。",
         w: [["cafeteria", "員工餐廳"], ["renovation", "整修"], ["temporary", "臨時的"], ["feature", "以……為特色"]],
         q: [[["位於（過去分詞）", "定位中", "找到位置", "地點 (n.)"]], [["此外", "然而", "反而", "否則"]],
           [["這些餐廳的名單貼在公告欄上。", "員工餐廳已經營運十年。", "午休會縮短為三十分鐘。", "餐車在很多城市都很受歡迎。"], ["✓ 前句提到附近餐廳有優惠，接著說名單在哪裡看，最連貫。", "✗ 餐廳歷史和這段的臨時安排無關。", "✗ 文中沒有提到午休變短，放這裡很突兀。", "✗ 這是一般性描述，和公司的安排無關。"]],
           [["不便 (n.)", "不方便的 (adj.)", "方便 (n.)", "方便的 (adj.)"]]] }]
    ],
    p7: [
      [{ title: "E-mail", text: "To: All Staff\nFrom: Rebecca Huang, Human Resources\nDate: April 2\nSubject: Volunteer day\n\nDear colleagues,\n\nThis year's company volunteer day will take place on Saturday, April 26. We will be working with the Riverside Park Association to plant trees and clean up the walking paths along the river. Lunch and T-shirts will be provided for all volunteers.\n\nLast year, more than eighty employees took part, and we hope to have even more this time. Family members are also welcome to join. If you would like to participate, please sign up on the HR page of the company intranet by April 18. Please indicate the number of family members who will come with you so that we can order enough lunches.\n\nBest regards,\nRebecca Huang",
        qs: [
          ["main", "What is the purpose of the e-mail?", ["To invite employees to a community event", "To announce a new park", "To introduce a new HR manager", "To explain a change in work hours"], 0, "整封信在介紹志工日並邀請員工報名參加。", "這封 e-mail 的目的是什麼？", ["邀請員工參加社區活動", "宣布新公園啟用", "介紹新的人資經理", "說明工作時間的改變"], "This year's company volunteer day will take place on Saturday, April 26."],
          ["detail", "What will volunteers do?", ["Plant trees", "Build a playground", "Paint a building", "Teach children"], 0, "會和公園協會一起種樹、清理步道。", "志工會做什麼？", ["種樹", "蓋遊樂場", "粉刷建築", "教小朋友"], "plant trees and clean up the walking paths along the river"],
          ["detail", "What is indicated about last year's event?", ["Many employees participated.", "It took place in April.", "It was canceled because of rain.", "Family members could not attend."], 0, "去年有超過八十名員工參加。", "關於去年的活動，文中提到什麼？", ["很多員工參加。", "在四月舉行。", "因下雨取消。", "家人不能參加。"], "Last year, more than eighty employees took part"],
          ["detail", "Why are employees asked to report the number of family members?", ["So that enough food can be ordered", "So that T-shirts can be printed", "So that buses can be reserved", "So that name tags can be made"], 0, "要知道人數才能訂足夠的午餐。", "為什麼要員工回報家人人數？", ["才能訂足夠的食物", "才能印 T 恤", "才能訂遊覽車", "才能做名牌"], "so that we can order enough lunches"]
        ] },
       { t: "收件人：全體員工\n寄件人：人資部 Rebecca Huang\n日期：4 月 2 日\n主旨：志工日\n\n各位同仁：\n\n今年的公司志工日將在 4 月 26 日（週六）舉行。我們會和河濱公園協會合作，種樹並清理河邊的步道。所有志工都會提供午餐和 T 恤。\n\n去年有超過八十名員工參加，希望這次人更多。也歡迎家人一起參加。想參加的人，請在 4 月 18 日前到公司內網的人資頁面報名。請註明會有幾位家人同行，讓我們訂足夠的午餐。\n\nRebecca Huang 敬上",
         w: [["volunteer", "志工"], ["take part", "參加"], ["intranet", "內部網路"], ["indicate", "註明"]] }],
      [{ title: "Text message chain", text: "Martin Cole [10:02 A.M.]\nHi Priya. I'm at the client's office, but the projector here won't connect to my laptop.\n\nPriya Nair [10:04 A.M.]\nDid you bring the adapter from the supply room?\n\nMartin Cole [10:05 A.M.]\nI thought I had it, but it's not in my bag.\n\nPriya Nair [10:06 A.M.]\nNo problem. I can e-mail the slides to their assistant. They can show them from their computer.\n\nMartin Cole [10:07 A.M.]\nThat would work. Her name is Emma Lind. The presentation starts at 10:30.\n\nPriya Nair [10:08 A.M.]\nI'm sending it now.",
        qs: [
          ["main", "Why does Mr. Cole contact Ms. Nair?", ["He has a problem with equipment.", "He is late for a meeting.", "He needs a client's address.", "He wants to cancel a presentation."], 0, "投影機接不上他的筆電，是設備問題。", "Cole 先生為什麼聯絡 Nair 女士？", ["他遇到設備問題。", "他開會遲到。", "他需要客戶地址。", "他想取消簡報。"], "the projector here won't connect to my laptop"],
          ["intent", "At 10:07 A.M., what does Mr. Cole most likely mean when he writes, \"That would work\"?", ["He agrees with Ms. Nair's solution.", "He has fixed the projector.", "He will buy a new adapter.", "He thinks the slides need changes."], 0, "Nair 提議把投影片寄給對方助理，他回 That would work＝這樣可行，表示同意。", "10:07 Cole 先生寫「That would work」最可能是什麼意思？", ["他同意 Nair 女士的辦法。", "他修好投影機了。", "他會買新的轉接頭。", "他覺得投影片要修改。"], "I can e-mail the slides to their assistant."],
          ["infer", "Who most likely is Emma Lind?", ["An assistant at the client's office", "Mr. Cole's manager", "A technician", "A new employee"], 0, "Nair 說要把檔案寄給客戶的助理，Cole 接著說她的名字是 Emma Lind。", "Emma Lind 最可能是誰？", ["客戶辦公室的助理", "Cole 先生的主管", "技術人員", "新進員工"], "Her name is Emma Lind."],
          ["detail", "What did Mr. Cole forget?", ["An adapter", "His laptop", "Some printed handouts", "The client's phone number"], 0, "他以為有帶轉接頭，結果不在包包裡。", "Cole 先生忘了帶什麼？", ["轉接頭", "他的筆電", "紙本講義", "客戶的電話號碼"], "I thought I had it, but it's not in my bag."]
        ] },
       { t: "Martin Cole［上午 10:02］\n嗨 Priya。我在客戶的辦公室，但這裡的投影機接不上我的筆電。\n\nPriya Nair［上午 10:04］\n你有帶用品室的轉接頭嗎？\n\nMartin Cole［上午 10:05］\n我以為有，但不在我包包裡。\n\nPriya Nair［上午 10:06］\n沒問題。我可以把投影片寄給他們的助理，他們可以用自己的電腦播。\n\nMartin Cole［上午 10:07］\n這樣可以。她叫 Emma Lind。簡報十點半開始。\n\nPriya Nair［上午 10:08］\n我現在就寄。",
         w: [["projector", "投影機"], ["adapter", "轉接頭"], ["slides", "投影片"]] }],
      [{ title: "Advertisement + E-mail", text: "PASSAGE 1 — Advertisement\n\nBrightview Language School\nSummer Courses for Professionals\n\nBusiness English (Mon/Wed, 6–8 P.M.) — $320\nPresentation Skills (Tue/Thu, 6–8 P.M.) — $280\nBusiness Writing (Saturday, 10 A.M.–1 P.M.) — $250\n\nAll courses run for eight weeks, starting July 7. Register by June 20 and receive 15 percent off. Companies that register five or more employees receive an additional discount.\n\nPASSAGE 2 — E-mail\n\nTo: info@brightviewschool.com\nFrom: Lucas Meyer\nDate: June 24\nSubject: Course registration\n\nHello,\n\nI would like to register for one of your summer courses. I work late on Mondays and Wednesdays, so I can only attend classes on other days. I am especially interested in improving my writing, since I write many reports for my company. Could you tell me whether there are still seats available?\n\nThank you,\nLucas Meyer",
        qs: [
          ["main", "What is the purpose of the e-mail?", ["To ask about enrolling in a class", "To request a refund", "To complain about a teacher", "To apply for a teaching position"], 0, "Meyer 先生想報名課程，並問還有沒有名額。", "這封 e-mail 的目的是什麼？", ["詢問報名課程", "要求退款", "抱怨老師", "應徵教職"], "I would like to register for one of your summer courses."],
          ["detail", "How long do the courses last?", ["Eight weeks", "Two hours", "Five weeks", "Three months"], 0, "所有課程都是八週。", "課程為期多久？", ["八週", "兩小時", "五週", "三個月"], "All courses run for eight weeks"],
          ["infer", "Which course will Mr. Meyer most likely take?", ["Business Writing", "Business English", "Presentation Skills", "None of the courses"], 0, "雙篇比對：他週一、週三要加班，又想加強寫作，週六的商業寫作課最符合。", "Meyer 先生最可能上哪一門課？", ["商業寫作", "商用英文", "簡報技巧", "都不上"], "I am especially interested in improving my writing"],
          ["infer", "What is suggested about Mr. Meyer?", ["He will not receive the early registration discount.", "He works for a language school.", "He has taken a course before.", "He is registering with coworkers."], 0, "雙篇比對：6 月 20 日前報名才打八五折，他 6 月 24 日才寫信，已經過了期限。", "文中暗示 Meyer 先生怎樣？", ["他拿不到早鳥優惠。", "他在語言學校工作。", "他以前上過課。", "他和同事一起報名。"], "Register by June 20 and receive 15 percent off."],
          ["detail", "What is offered to companies?", ["An extra discount for group registrations", "Free textbooks", "Classes at their offices", "A free trial lesson"], 0, "公司幫五位以上員工報名可再打折。", "公司可以得到什麼？", ["團體報名的額外折扣", "免費教科書", "到公司上課", "免費試聽課"], "Companies that register five or more employees receive an additional discount."]
        ] },
       { t: "第 1 篇：廣告\n\nBrightview 語言學校\n上班族夏季課程\n\n商用英文（週一、週三，晚上 6–8 點）— 320 美元\n簡報技巧（週二、週四，晚上 6–8 點）— 280 美元\n商業寫作（週六，上午 10 點–下午 1 點）— 250 美元\n\n所有課程為期八週，7 月 7 日開課。6 月 20 日前報名打八五折。公司幫五位以上員工報名，可享額外折扣。\n\n第 2 篇：e-mail\n\n收件人：info@brightviewschool.com\n寄件人：Lucas Meyer\n日期：6 月 24 日\n主旨：課程報名\n\n您好：\n\n我想報名你們的一門夏季課程。我週一和週三要加班，所以只能上其他日子的課。我特別想加強寫作，因為我要幫公司寫很多報告。可以告訴我是否還有名額嗎？\n\n謝謝，\nLucas Meyer",
         w: [["professional", "專業人士；上班族"], ["register", "報名"], ["additional", "額外的"], ["available", "有空的；可取得的"]] }]
    ]
  });

  /* ==================== 模考 2 ==================== */
  form("模考 2", {
    p2: [
      ["What time does the training session start?", ["Check the e-mail from HR.", "It's a training manual.", "In Room 300."], 0, "What time 問時間。「Check the e-mail from HR.」叫對方看人資的信，是間接回答。「It's a training manual.」重複 training，講的是手冊。「In Room 300.」答地點。", "訓練課程幾點開始？", ["看一下人資寄的信。", "那是訓練手冊。", "在 300 號教室。"]],
      ["Who will replace Mr. Fischer while he's away?", ["Ms. Tan will cover for him.", "Next to the window.", "He's going to Rome."], 0, "Who 問人。「Ms. Tan will cover for him.」直接說是 Tan 女士代理。「Next to the window.」用 replace 和 place 發音相近、答位置當陷阱。「He's going to Rome.」重複 away 的話題，講他去哪裡，沒說誰代理。", "Fischer 先生不在時，誰代理他？", ["Tan 女士會代他的班。", "在窗戶旁邊。", "他要去羅馬。"]],
      ["Where did you put the client contracts?", ["They're on your desk.", "Yes, I signed them.", "Last Tuesday."], 0, "Where 問地點。「They're on your desk.」直接說在你桌上。「Yes, I signed them.」Wh 問句不能用 Yes 回答。「Last Tuesday.」答時間。", "客戶合約你放在哪裡？", ["在你桌上。", "對，我簽了。", "上週二。"]],
      ["Why don't we take a short break?", ["Good idea — I could use some coffee.", "Because it's broken.", "It was a long break."], 0, "Why don't we 是提議，不是問原因。「Good idea — I could use some coffee.」贊成並說想喝咖啡。「Because it's broken.」把提議當成問原因來回答，又用 broken 和 break 相近當陷阱。「It was a long break.」重複 break，用過去式評論休息時間。", "我們何不休息一下？", ["好主意，我正想喝杯咖啡。", "因為它壞了。", "那次休息很久。"]],
      ["Have the new brochures been printed yet?", ["They'll be ready on Friday.", "A printer cartridge.", "Yes, it's brand new."], 0, "問小冊子印好沒。「They'll be ready on Friday.」說週五才好，也就是還沒印好。「A printer cartridge.」用 print 聯想到墨水匣當陷阱。「Yes, it's brand new.」重複 new，主詞 it 也和複數的小冊子不合。", "新的小冊子印好了嗎？", ["週五會好。", "印表機墨水匣。", "對，那是全新的。"]],
      ["Should we hold the event indoors or outdoors?", ["The forecast says it might rain.", "Yes, let's hold it.", "Through the side door."], 0, "選擇問句。「The forecast says it might rain.」說可能下雨，暗示辦在室內，是間接選擇。「Yes, let's hold it.」選擇問句不能用 Yes 回答。「Through the side door.」用 door 和 indoors 相近當陷阱。", "活動要辦在室內還是戶外？", ["氣象預報說可能會下雨。", "好，就辦吧。", "從側門。"]],
      ["You're coming to the sales conference, aren't you?", ["I'm still waiting for approval.", "Sales have increased.", "It's in the conference room."], 0, "附加問句問會不會來。「I'm still waiting for approval.」說還在等核准，表示還不確定，是間接回答。「Sales have increased.」重複 sales。「It's in the conference room.」重複 conference，答地點。", "你會來業務會議，對吧？", ["我還在等核准。", "銷售額增加了。", "在會議室。"]],
      ["How much is the delivery fee?", ["It's free for orders over fifty dollars.", "It was delivered yesterday.", "About three days."], 0, "How much 問價錢。「It's free for orders over fifty dollars.」說滿五十美元免運，回答了運費。「It was delivered yesterday.」重複 deliver，講什麼時候送到。「About three days.」答時間長度。", "運費多少？", ["訂單滿五十美元免運。", "昨天送到的。", "大約三天。"]],
      ["I'm having trouble opening this file.", ["Let me take a look.", "The store opens at ten.", "A file cabinet."], 0, "直述句說打不開檔案。「Let me take a look.」主動說要幫忙看看。「The store opens at ten.」重複 open，講的是商店營業時間。「A file cabinet.」用 file 的另一個意思（檔案櫃）當陷阱。", "我打不開這個檔案。", ["我來看看。", "店十點開門。", "一個檔案櫃。"]],
      ["Which hotel are you staying at in Seoul?", ["The one near the convention center.", "For three nights.", "I stayed late yesterday."], 0, "Which 問哪一家。「The one near the convention center.」說是會議中心附近那家。「For three nights.」答住幾晚。「I stayed late yesterday.」用 stay 的另一個用法（留到很晚）當陷阱。", "你在首爾住哪一家飯店？", ["會議中心附近那家。", "住三晚。", "我昨天留到很晚。"]]
    ],
    p34: [
      { part: 3, title: "Conversation · Office move", lines: [
        ["M", "Hi, Karen. Do you know when the movers are coming to pack up our department?", "嗨，Karen。你知道搬家公司什麼時候來打包我們部門嗎？"],
        ["W", "They're scheduled for Thursday morning. We need to label all our boxes with our new room numbers by Wednesday evening.", "預定週四早上。我們要在週三晚上前，把所有箱子貼上新辦公室的房號。"],
        ["M", "Wednesday? I'm visiting clients in Denver until Thursday afternoon.", "週三？我在丹佛拜訪客戶，要到週四下午才回來。"],
        ["W", "Don't worry. If you pack your things before you leave, I'll put the labels on for you.", "別擔心。你出發前先把東西打包好，我幫你貼標籤。"]],
        qs: [
          ["lmain", "What are the speakers mainly discussing?", ["Preparing for an office move", "Planning a client visit", "Ordering office furniture", "Hiring a moving company"], 0, "整段在講搬家公司來打包、要貼房號標籤，是在準備搬辦公室。", "說話者主要在討論什麼？", ["準備搬辦公室", "安排拜訪客戶", "訂購辦公家具", "雇用搬家公司"], "Do you know when the movers are coming to pack up our department?"],
          ["lintent", "Why does the man say, \"I'm visiting clients in Denver until Thursday afternoon\"?", ["To explain why he cannot meet a deadline", "To ask the woman to go with him", "To suggest changing the moving date", "To complain about his schedule"], 0, "要在週三晚上前貼好標籤，他週四下午才回來，說這句是在解釋自己趕不上期限。", "男士為什麼說「我在丹佛拜訪客戶，要到週四下午才回來」？", ["說明他趕不上期限", "請女士和他一起去", "建議改搬家日期", "抱怨自己的行程"], "We need to label all our boxes with our new room numbers by Wednesday evening."],
          ["ldetail", "What does the woman offer to do?", ["Label the man's boxes", "Pack the man's belongings", "Call the moving company", "Visit the clients"], 0, "她說他先打包好，她會幫他貼標籤。", "女士主動說要做什麼？", ["幫男士的箱子貼標籤", "幫男士打包東西", "打給搬家公司", "去拜訪客戶"], "I'll put the labels on for you."]
        ] },
      { part: 3, title: "Conversation · Catering order", lines: [
        ["W", "Hello, this is Mia from Parkside Dental. I'd like to change the lunch order we placed for tomorrow's staff meeting.", "你好，我是 Parkside 牙醫診所的 Mia。我想更改明天員工會議的午餐訂單。"],
        ["M", "Of course. I see you ordered sandwiches for twelve people. What would you like to change?", "沒問題。我看到你們訂了十二人份的三明治。想改什麼呢？"],
        ["W", "Three more people will be attending, so we need fifteen. Also, could you include a few vegetarian options?", "會多三個人參加，所以要十五份。另外，可以加幾份素食嗎？"],
        ["M", "Sure. Since the order is now over a certain amount, delivery will be free.", "可以。因為訂單金額超過一定數字，運費就免了。"]],
        qs: [
          ["lmain", "Why is the woman calling?", ["To change an order", "To make a dental appointment", "To complain about a delivery", "To ask about prices"], 0, "她一開始就說想更改午餐訂單。", "女士為什麼打電話？", ["更改訂單", "預約看牙", "抱怨送貨", "詢問價格"], "I'd like to change the lunch order"],
          ["ldetail", "How many people will attend the meeting?", ["Fifteen", "Twelve", "Three", "Twenty"], 0, "原本十二人，多三人，所以是十五人。", "會議會有幾個人參加？", ["十五人", "十二人", "三人", "二十人"], "so we need fifteen"],
          ["ldetail", "What does the man say about delivery?", ["It will not cost anything.", "It will arrive late.", "It must be paid in advance.", "It is not available tomorrow."], 0, "他說訂單金額夠了，運費免費。", "關於送貨，男士說了什麼？", ["不用付錢。", "會晚到。", "必須先付款。", "明天無法送。"], "delivery will be free"]
        ] },
      { part: 4, title: "Talk · Telephone message", lines: [
        ["N", "Hello, Mr. Ramirez. This is Linda calling from Harbor Auto Repair. We've finished the inspection of your car, and the brakes need to be replaced. The repair will cost about four hundred dollars, and it will take most of tomorrow. If you'd like us to go ahead, please call us back before five o'clock today so we can order the parts. Otherwise, you can pick up your car anytime this evening.", "Ramirez 先生您好，我是 Harbor 汽車維修的 Linda。我們已經檢查完您的車，煞車需要更換。修理費大約四百美元，明天大部分時間都要用來修。如果您要我們進行，請在今天五點前回電，讓我們訂零件。不然的話，您今晚隨時可以來取車。"]],
        qs: [
          ["lmain", "What is the purpose of the message?", ["To report the results of an inspection", "To confirm an appointment", "To advertise a sale", "To apologize for a delay"], 0, "她說檢查完了，煞車要換，是在報告檢查結果。", "這通留言的目的是什麼？", ["報告檢查結果", "確認預約", "宣傳特價", "為延誤道歉"], "We've finished the inspection of your car"],
          ["ldetail", "How long will the repair take?", ["Most of a day", "About an hour", "Two days", "A week"], 0, "修理要花明天大部分的時間。", "修理需要多久？", ["將近一整天", "大約一小時", "兩天", "一週"], "it will take most of tomorrow"],
          ["ldetail", "Why should Mr. Ramirez call back before five o'clock?", ["So the business can order parts", "So he can get a discount", "So his car can be washed", "So he can speak to a manager"], 0, "五點前回電，他們才能訂零件。", "Ramirez 先生為什麼要在五點前回電？", ["店家才能訂零件", "他才能拿到折扣", "他的車才能洗", "他才能和經理談"], "please call us back before five o'clock today so we can order the parts"]
        ] }
    ],
    p5: [
      ["vocab", "All travel expenses must be ------- by a department manager.", ["approved", "proved", "improved", "reproved"], 0, "費用要經主管「核准」，用 approved。", "所有差旅費都必須經部門經理核准。", ["核准", "證明", "改善", "責備"], [["travel expenses", "差旅費"]]],
      ["pos", "The sales team worked ------- to finish the proposal on time.", ["efficiently", "efficient", "efficiency", "efficiencies"], 0, "修飾動詞 worked 要用副詞 efficiently。", "業務團隊很有效率地工作，準時完成了提案。", ["有效率地 (adv.)", "有效率的 (adj.)", "效率 (n.)", "效率（複數 n.）"], []],
      ["verbal", "Ms. Watts suggested ------- the meeting to next week.", ["moving", "to move", "move", "moved"], 0, "suggest 後面接動名詞：suggest V-ing。", "Watts 女士建議把會議改到下週。", ["移動（動名詞）", "移動（不定詞）", "移動（原形）", "移動（過去式）"], []],
      ["prep", "The office will be closed ------- July 4 for the national holiday.", ["on", "in", "at", "for"], 0, "特定日期前面用 on。", "辦公室 7 月 4 日因國定假日休息。", ["在（日期）", "在（月、年）", "在（時間點）", "為了"], []],
      ["tense", "The construction of the new library ------- last month.", ["began", "has begun", "begins", "will begin"], 0, "last month 是過去的時間點，用過去式 began。", "新圖書館上個月開始動工。", ["開始了（過去式）", "已經開始", "開始（現在式）", "將開始"], [["construction", "建造"]]],
      ["conj", "Please call the help desk ------- you have any problems with your computer.", ["if", "unless", "although", "whether"], 0, "電腦有問題「的話」就打給服務台，用 if。", "如果電腦有任何問題，請打給服務台。", ["如果", "除非", "雖然", "是否"], [["help desk", "服務台"]]],
      ["voice", "The winners of the design contest ------- by a panel of experts.", ["were selected", "selected", "selecting", "have selected"], 0, "得獎者是「被選出」的，by a panel 是行為者，用被動。", "設計比賽的得獎者由專家評審團選出。", ["被選出（被動）", "選出（主動）", "選擇中", "已選出（主動）"], [["panel", "評審團"]]],
      ["rel", "Employees ------- want to attend the workshop should register by Friday.", ["who", "which", "whose", "whom"], 0, "先行詞是人（Employees），在子句中當主詞，用 who。", "想參加工作坊的員工請在週五前報名。", ["（指人，主格）", "（指物）", "……的", "（指人，受格）"], []],
      ["vocab", "The company plans to ------- its product line to include sports equipment.", ["expand", "extend to", "enlarge on", "increase up"], 0, "expand its product line＝擴大產品線，固定搭配。", "公司計畫擴大產品線，納入運動器材。", ["擴大", "延伸到", "詳述", "（錯誤搭配）"], [["product line", "產品線"]]],
      ["pron", "The managers met to discuss ------- plans for the coming year.", ["their", "they", "them", "theirs"], 0, "名詞 plans 前面要用所有格 their。", "經理們開會討論他們來年的計畫。", ["他們的", "他們（主格）", "他們（受格）", "他們的（所有格代名詞）"], []],
      ["comp", "This year's conference attracted ------- participants than ever before.", ["more", "most", "much", "many"], 0, "than 前面要用比較級；participants 可數，用 more。", "今年的會議吸引了比以往更多的參加者。", ["更多", "最多", "很多（不可數）", "很多"], [["participant", "參加者"]]],
      ["pos","The new branch is ------- located near the subway station.",["conveniently","convenient","convenience","conveniences"],0,"修飾分詞 located 要用副詞 conveniently；be conveniently located＝地點方便。","新分店位在地鐵站附近，交通很方便。",["方便地 (adv.)","方便的 (adj.)","方便 (n.)","便利設施 (n.)"],[["branch","分店"]]],
      ["agree", "Both the director and her assistant ------- attending the conference in Berlin.", ["are", "is", "was", "has"], 0, "Both A and B 是複數主詞，動詞用 are。", "主任和她的助理都會參加柏林的會議。", ["是（複數）", "是（單數）", "是（單數過去式）", "有（單數）"], []],
      ["verbal", "The manager was pleased ------- that sales had increased.", ["to learn", "learning", "learned", "learn"], 0, "be pleased to V＝很高興做某事；表達情緒的形容詞後面接不定詞。", "經理很高興得知業績成長了。", ["得知（不定詞）", "得知（動名詞）", "得知（過去式）", "得知（原形）"], []],
      ["pos", "Customer ------- is our top priority.", ["satisfaction", "satisfy", "satisfied", "satisfying"], 0, "Customer satisfaction＝顧客滿意度，主詞要用名詞。", "顧客滿意度是我們的首要任務。", ["滿意 (n.)", "使滿意 (v.)", "滿意的", "令人滿意的"], [["priority", "優先事項"]]],
      ["prep", "Ms. Park has worked at the firm ------- more than ten years.", ["for", "since", "during", "by"], 0, "for + 一段時間（more than ten years）。since 接時間點。", "朴女士已在這家公司工作十多年。", ["（持續）……之久", "自從（時間點）", "在……期間", "在……之前"], []],
      ["vocab", "Due to high demand, the concert tickets were sold out ------- .", ["quickly", "lately", "hardly", "nearly"], 0, "需求高，所以「很快」賣光，用 quickly。", "由於需求很高，演唱會門票很快就賣光了。", ["很快地", "最近", "幾乎不", "幾乎"], [["sold out", "售完"]]],
      ["conj", "The flight was delayed, ------- we missed our connection.", ["so", "but", "or", "yet"], 0, "前因後果，用 so（所以）。", "班機延誤，所以我們錯過了轉機。", ["所以", "但是", "或者", "然而"], [["connection", "轉機"]]],
      ["vocab", "The new policy will take ------- on January 1.", ["effect", "affect", "effort", "effective"], 0, "take effect＝生效，固定說法。affect 是動詞。", "新政策將於 1 月 1 日生效。", ["效果", "影響 (v.)", "努力", "有效的"], [["policy", "政策"]]],
      ["tense", "By next spring, the company ------- its new headquarters.", ["will have completed", "completed", "has completed", "completes"], 0, "By + 未來時間點，表示在那之前會已完成，用未來完成式。", "到明年春天，公司就會完成新總部。", ["將已完成", "完成了", "已經完成", "完成（現在式）"], [["headquarters", "總部"]]]
    ],
    p6: [
      [{ title: "E-mail", head: "To: Daniel Ruiz\nFrom: Oakwood Apartments Management\nSubject: Maintenance visit",
        text: "Dear Mr. Ruiz,\n\nThis is a reminder that our maintenance team will [1] the heating system in your apartment on Tuesday, October 8, between 9:00 A.M. and noon. [2] You do not need to be at home during the visit. However, please make sure that the area around the heater is clear. If this time is not [3] for you, please contact the management office by Friday to arrange another date. Thank you for your [4].\n\nOakwood Apartments Management",
        qs: [
          ["vocab", ["inspect", "expect", "respect", "suspect"], 0, "維修人員要「檢查」暖氣系統，用 inspect。"],
          ["context", ["The inspection usually takes about thirty minutes.", "Rent is due on the first of each month.", "The swimming pool will open in May.", "New residents are moving in next week."], 0, "前句說會來檢查暖氣，接著說明檢查要多久，最連貫。"],
          ["pos", ["convenient", "convenience", "conveniently", "convene"], 0, "is not 後面要接形容詞 convenient。"],
          ["vocab", ["cooperation", "corporation", "coordination", "competition"], 0, "Thank you for your cooperation＝謝謝您的配合，固定說法。"]
        ] },
       { t: "Ruiz 先生您好：\n\n提醒您，我們的維修團隊將在 10 月 8 日（週二）上午 9 點到中午之間，檢查您公寓的暖氣系統。檢查通常大約三十分鐘。檢查時您不必在家，但請確認暖氣周圍沒有堆放東西。如果這個時間不方便，請在週五前聯絡管理室另約時間。謝謝您的配合。\n\nOakwood 公寓管理室",
         w: [["maintenance", "維修"], ["heating system", "暖氣系統"], ["clear", "淨空的"], ["arrange", "安排"]],
         q: [[["檢查", "期待", "尊重", "懷疑"]],
           [["檢查通常大約三十分鐘。", "每月一號要繳房租。", "游泳池五月開放。", "下週有新住戶搬進來。"], ["✓ 前句說要來檢查，接著說要多久，資訊連貫。", "✗ 繳房租和這次檢查無關。", "✗ 游泳池和暖氣檢查無關。", "✗ 新住戶和這封通知無關。"]],
           [["方便的 (adj.)", "方便 (n.)", "方便地 (adv.)", "召集 (v.)"]], [["配合", "公司", "協調", "競爭"]]] }],
      [{ title: "Article", head: "Local Company Wins Award",
        text: "Greenleaf Packaging, a company based in Portland, has won this year's Business Sustainability Award. The company was recognized for [1] its plastic use by 60 percent over the past three years. Instead of plastic, Greenleaf now uses packaging made from recycled paper. [2] \"Our customers have responded very positively,\" said CEO Anna Weber. The company plans to [3] its recycling program to two more cities next year. The award will be presented at a ceremony [4] at the City Convention Center on May 10.",
        qs: [
          ["verbal", ["reducing", "reduce", "reduced", "to reduce"], 0, "介系詞 for 後面接動名詞 reducing。"],
          ["context", ["This change has also lowered the company's shipping costs.", "Portland is known for its many parks.", "The company was founded by Ms. Weber's father.", "Plastic was invented more than a century ago."], 0, "前句說改用再生紙包裝，這句補充這個改變的另一個好處，最連貫。"],
          ["vocab", ["expand", "explain", "expose", "export"], 0, "把回收計畫「擴大」到另外兩個城市，用 expand。"],
          ["verbal", ["held", "holding", "holds", "hold"], 0, "典禮是「被舉辦」的，用過去分詞 held 修飾 ceremony。"]
        ] },
       { t: "總部在波特蘭的 Greenleaf 包裝公司，獲得今年的企業永續獎。這家公司因為在過去三年把塑膠用量減少了 60% 而獲獎。Greenleaf 現在改用再生紙做的包裝，取代塑膠。這個改變也降低了公司的運送成本。「我們的顧客反應非常正面，」執行長 Anna Weber 說。公司計畫明年把回收計畫擴大到另外兩個城市。獎項將在 5 月 10 日於市立會議中心舉行的典禮上頒發。",
         w: [["sustainability", "永續"], ["recognize", "表揚"], ["recycled", "回收再製的"], ["ceremony", "典禮"]],
         q: [[["減少（動名詞）", "減少（原形）", "減少（過去式）", "減少（不定詞）"]],
           [["這個改變也降低了公司的運送成本。", "波特蘭以公園眾多聞名。", "這家公司是 Weber 女士的父親創立的。", "塑膠是一百多年前發明的。"], ["✓ 前句講改用再生紙，這句補充改變帶來的好處，最連貫。", "✗ 城市特色和獲獎原因無關。", "✗ 公司創辦人放在這裡打斷了包裝話題。", "✗ 塑膠的歷史和這家公司無關。"]],
           [["擴大", "解釋", "暴露", "出口"]], [["被舉辦的（過去分詞）", "舉辦中", "舉辦（第三人稱）", "舉辦（原形）"]]] }]
    ],
    p7: [
      [{ title: "Notice", text: "IMPORTANT NOTICE — Elm Street Public Library\n\nBeginning on Monday, September 9, the library will introduce a new self-checkout system. Visitors will be able to borrow books by scanning their library cards and the barcodes on the books at one of six new machines near the main entrance. Library staff will be available at the machines during the first two weeks to help visitors learn how to use them.\n\nThe front desk will remain open for questions, membership applications, and payment of late fees. Please note that DVDs and magazines must still be checked out at the front desk.\n\nWe hope this new system will reduce waiting times, especially on busy weekend afternoons.",
        qs: [
          ["main", "What is the purpose of the notice?", ["To announce a new service", "To explain a change in opening hours", "To ask for volunteers", "To advertise a book sale"], 0, "公告在介紹圖書館的新自助借書系統。", "這則公告的目的是什麼？", ["宣布新服務", "說明開放時間的改變", "徵求志工", "宣傳書籍特賣"], "the library will introduce a new self-checkout system"],
          ["detail", "What will library staff do during the first two weeks?", ["Help visitors use the machines", "Issue new library cards", "Repair damaged books", "Collect late fees at the entrance"], 0, "頭兩週工作人員會在機器旁協助訪客學怎麼用。", "頭兩週圖書館員會做什麼？", ["協助訪客使用機器", "發新借書證", "修補破損的書", "在門口收逾期費"], "Library staff will be available at the machines during the first two weeks"],
          ["detail", "What must still be borrowed at the front desk?", ["DVDs", "Children's books", "Reference books", "Newspapers"], 0, "DVD 和雜誌還是要在櫃檯借。", "什麼仍然要在櫃檯借？", ["DVD", "童書", "參考書", "報紙"], "DVDs and magazines must still be checked out at the front desk"],
          ["infer", "What is suggested about the library?", ["It is often crowded on weekends.", "It will close the front desk.", "It is moving to a new building.", "It charges a membership fee."], 0, "希望新系統減少等待時間，特別是週末下午，暗示週末常常人多。", "文中暗示這座圖書館怎樣？", ["週末常常很擠。", "會關閉櫃檯。", "要搬到新大樓。", "要收會員費。"], "especially on busy weekend afternoons"]
        ] },
       { t: "重要公告 — Elm 街公共圖書館\n\n從 9 月 9 日（週一）開始，圖書館將啟用新的自助借書系統。訪客可以在大門附近六台新機器的任一台，掃描借書證和書上的條碼借書。頭兩週會有館員在機器旁，協助訪客學習使用。\n\n櫃檯仍會開放，處理問題諮詢、會員申請和逾期罰款繳費。請注意，DVD 和雜誌仍須在櫃檯辦理借閱。\n\n我們希望新系統能減少等候時間，特別是在忙碌的週末下午。",
         w: [["self-checkout", "自助結帳／借閱"], ["barcode", "條碼"], ["late fee", "逾期罰款"], ["check out", "借出"]] }],
      [{ title: "Online chat discussion", text: "Tom Becker [3:15 P.M.]\nHi all. The Lisbon client wants to move our video call from Thursday to Friday morning. Does that work for everyone?\n\nAisha Khan [3:16 P.M.]\nFriday morning is fine with me.\n\nGeorge Patel [3:18 P.M.]\nI'm presenting at the trade show on Friday until noon.\n\nTom Becker [3:19 P.M.]\nThe client is three hours behind us, so we could do it at 1:00 our time. That would be 10:00 A.M. for them.\n\nGeorge Patel [3:20 P.M.]\nThat works. I'll be back at my desk by then.\n\nAisha Khan [3:21 P.M.]\nI'll update the calendar invitation and send the agenda again.",
        qs: [
          ["main", "What are the writers mainly discussing?", ["Rescheduling a call with a client", "Preparing for a trade show", "Hiring a new team member", "Booking a trip to Lisbon"], 0, "客戶想把視訊會議從週四改到週五，大家在協調時間。", "他們主要在討論什麼？", ["重新安排和客戶的通話", "準備商展", "招募新成員", "訂去里斯本的行程"], "The Lisbon client wants to move our video call from Thursday to Friday morning."],
          ["intent", "At 3:18 P.M., why does Mr. Patel write, \"I'm presenting at the trade show on Friday until noon\"?", ["To indicate that he is not available in the morning", "To invite his coworkers to the trade show", "To ask for help with a presentation", "To suggest canceling the call"], 0, "大家在問週五早上可不可以，他說自己中午前要在商展簡報，意思是早上不行。", "3:18 Patel 先生為什麼寫「我週五中午前要在商展簡報」？", ["表示他早上沒空", "邀請同事去商展", "請大家幫忙準備簡報", "建議取消通話"], "Does that work for everyone?"],
          ["detail", "What time will the call most likely take place for the client?", ["At 10:00 A.M.", "At 1:00 P.M.", "At noon", "At 9:00 A.M."], 0, "Becker 說他們這邊一點，對客戶來說是早上十點。", "對客戶來說，通話最可能在幾點？", ["上午 10 點", "下午 1 點", "中午", "上午 9 點"], "That would be 10:00 A.M. for them."],
          ["detail", "What will Ms. Khan do next?", ["Send an updated invitation", "Call the client", "Prepare a presentation", "Book a meeting room"], 0, "她說會更新行事曆邀請並重寄議程。", "Khan 女士接下來會做什麼？", ["寄出更新後的邀請", "打給客戶", "準備簡報", "預訂會議室"], "I'll update the calendar invitation and send the agenda again."]
        ] },
       { t: "Tom Becker［下午 3:15］\n大家好。里斯本的客戶想把我們的視訊會議從週四改到週五早上。大家可以嗎？\n\nAisha Khan［下午 3:16］\n週五早上我可以。\n\nGeorge Patel［下午 3:18］\n我週五中午前要在商展簡報。\n\nTom Becker［下午 3:19］\n客戶比我們慢三小時，所以我們可以約我們這邊一點，對他們來說是早上十點。\n\nGeorge Patel［下午 3:20］\n可以。那時我已經回到座位了。\n\nAisha Khan［下午 3:21］\n我來更新行事曆邀請，再寄一次議程。",
         w: [["video call", "視訊通話"], ["trade show", "商展"], ["behind", "（時區）晚於"], ["agenda", "議程"]] }],
      [{ title: "Job posting + E-mail", text: "PASSAGE 1 — Job posting\n\nAssistant Store Manager — Copper Leaf Home Goods\n\nCopper Leaf Home Goods is hiring an assistant manager for its new store in Fairview, opening in November. The assistant manager will train new staff, manage inventory, and supervise the store when the manager is away. Applicants should have at least two years of retail experience. Weekend work is required. Applications must be submitted online by October 1.\n\nPASSAGE 2 — E-mail\n\nTo: hiring@copperleaf.com\nFrom: Grace Moreno\nDate: September 25\nSubject: Assistant Store Manager\n\nDear Hiring Team,\n\nI am writing about the assistant manager position at your new Fairview store. I have worked at Hartwell Furniture for three years, where I train all new sales associates. I recently moved to Fairview and am looking for a position close to home. I submitted my application on your Web site this morning, and I would welcome the chance to discuss it further.\n\nI should mention that I am taking a course on Saturday mornings until mid-December, so I would need to begin my weekend shifts in the afternoon until then.\n\nSincerely,\nGrace Moreno",
        qs: [
          ["main", "Why did Ms. Moreno write the e-mail?", ["To follow up on a job application", "To ask about store hours", "To complain about a product", "To recommend a coworker"], 0, "她說已經在網站上申請，寫信是想進一步爭取這個職位。", "Moreno 女士為什麼寫這封 e-mail？", ["跟進她的工作申請", "詢問營業時間", "抱怨產品", "推薦同事"], "I submitted my application on your Web site this morning"],
          ["detail", "What is one responsibility of the position?", ["Managing inventory", "Designing furniture", "Opening new stores", "Teaching a course"], 0, "職責包含管理庫存。", "這個職位的職責之一是什麼？", ["管理庫存", "設計家具", "開新店", "教課"], "manage inventory"],
          ["infer", "What is suggested about Ms. Moreno?", ["She meets the experience requirement.", "She has worked at Copper Leaf before.", "She lives far from Fairview.", "She missed the application deadline."], 0, "雙篇比對：要求至少兩年零售經驗，她在家具店工作了三年，符合條件。她 9 月 25 日申請，也沒錯過 10 月 1 日的期限。", "文中暗示 Moreno 女士怎樣？", ["她符合經驗要求。", "她以前在 Copper Leaf 工作過。", "她住得離 Fairview 很遠。", "她錯過了申請期限。"], "I have worked at Hartwell Furniture for three years"],
          ["detail", "What experience does Ms. Moreno mention?", ["Training new employees", "Managing a store", "Designing Web sites", "Teaching at a school"], 0, "她說自己負責訓練所有新進業務人員。", "Moreno 女士提到哪項經驗？", ["訓練新員工", "管理一家店", "設計網站", "在學校教書"], "where I train all new sales associates"],
          ["infer", "What requirement might be a problem for Ms. Moreno?", ["Working on weekends", "Applying online", "Having retail experience", "Living near the store"], 0, "雙篇比對：職缺要求週末上班，她到十二月中前週六早上要上課，週末只能從下午開始。", "哪項要求可能對 Moreno 女士造成問題？", ["週末上班", "線上申請", "零售經驗", "住在店附近"], "Weekend work is required."]
        ] },
       { t: "第 1 篇：徵才啟事\n\n副店長 — Copper Leaf 居家用品\n\nCopper Leaf 居家用品正在為 11 月開幕的 Fairview 新店招募副店長。副店長要訓練新員工、管理庫存，並在店長不在時管理店面。應徵者應具備至少兩年零售經驗，需要週末上班。請在 10 月 1 日前線上申請。\n\n第 2 篇：e-mail\n\n收件人：hiring@copperleaf.com\n寄件人：Grace Moreno\n日期：9 月 25 日\n主旨：副店長職缺\n\n招募團隊您好：\n\n我寫信是關於貴公司 Fairview 新店的副店長職缺。我在 Hartwell 家具工作了三年，負責訓練所有新進的業務人員。我最近搬到 Fairview，正在找離家近的工作。我今天早上已經在貴公司網站上提交申請，希望有機會進一步詳談。\n\n我要說明一下，我在十二月中前每週六早上要上課，所以在那之前，週末的班需要從下午開始。\n\nGrace Moreno 敬上",
         w: [["inventory", "庫存"], ["supervise", "管理；監督"], ["retail", "零售"], ["sales associate", "業務人員"], ["shift", "班"]] }]
    ]
  });

  /* ==================== 模考 3 ==================== */
  form("模考 3", {
    p2: [
      ["When is the new product being launched?", ["The date hasn't been announced.", "For lunch, I think.", "It's a great product."], 0, "When 問時間。「The date hasn't been announced.」說日期還沒公布，是間接回答。「For lunch, I think.」用 lunch 和 launch 發音相近當陷阱。「It's a great product.」重複 product，是在評論產品。", "新產品什麼時候上市？", ["日期還沒公布。", "我想是午餐。", "那是很棒的產品。"]],
      ["Who's in charge of the holiday party this year?", ["The marketing team volunteered.", "No, there's no charge.", "On December twentieth."], 0, "Who 問負責人。「The marketing team volunteered.」說行銷部自願負責，用單位回答也算正解。「No, there's no charge.」用 charge 的另一個意思（費用）當陷阱，Wh 問句也不能用 No 回答。「On December twentieth.」答日期。", "今年的節慶派對誰負責？", ["行銷部自願負責。", "不，不收費。", "12 月 20 日。"]],
      ["Why is the bank closed this afternoon?",["It's a national holiday.","Along the river bank.","Yes, it closes at three."],0,"Why 問原因。「It's a national holiday.」說今天是國定假日，回答了原因。「Along the river bank.」用 bank 的另一個意思（河岸）當陷阱。「Yes, it closes at three.」Wh 問句不能用 Yes 回答，又答的是幾點關門。","銀行今天下午為什麼沒開？",["今天是國定假日。","沿著河岸。","對，它三點關門。"]],
      ["Can you send me a copy of the contract?", ["I'll e-mail it to you right away.", "A contractor fixed it.", "He sent it last week."], 0, "請求寄合約。「I'll e-mail it to you right away.」說馬上寄，答應了請求。「A contractor fixed it.」用 contractor 和 contract 相近當陷阱。「He sent it last week.」重複 send，主詞也換成別人。", "可以寄一份合約給我嗎？", ["我馬上 e-mail 給你。", "一位包商修好了。", "他上週寄了。"]],
      ["Is the cafeteria open on weekends?", ["Only on Saturdays.", "I'd like a cup of coffee.", "It opened last year."], 0, "問週末有沒有開。「Only on Saturdays.」說只有週六開，回答了問題。「I'd like a cup of coffee.」用 cafeteria 聯想到點飲料當陷阱。「It opened last year.」重複 open，講的是什麼時候開幕。", "員工餐廳週末有開嗎？", ["只有週六開。", "我想要一杯咖啡。", "它去年開幕的。"]],
      ["Would you rather meet in person or by video call?", ["Video is easier for me this week.", "Yes, I'd rather not.", "The personnel office."], 0, "選擇問句。「Video is easier for me this week.」直接選了視訊。「Yes, I'd rather not.」選擇問句不能用 Yes 回答，內容也矛盾。「The personnel office.」用 personnel 和 person 相近當陷阱。", "你想當面開會還是視訊？", ["這週視訊對我比較方便。", "對，我寧可不要。", "人事室。"]],
      ["Didn't Ms. Hayes already approve the budget?", ["She wants to review it once more.", "A budget hotel.", "I approve of the plan."], 0, "否定問句問是不是已經核准了。「She wants to review it once more.」說她想再看一次，也就是還沒核准。「A budget hotel.」用 budget 的另一個意思（平價）當陷阱。「I approve of the plan.」重複 approve，主詞換成「我」，意思也變成贊成。", "Hayes 女士不是已經核准預算了嗎？", ["她想再看一次。", "一家平價旅館。", "我贊成這個計畫。"]],
      ["The elevator on the east side is out of order.", ["Let's take the stairs, then.", "I ordered it online.", "On the east coast."], 0, "直述句說電梯故障。「Let's take the stairs, then.」提議走樓梯，是合理的反應。「I ordered it online.」用 order 的另一個意思（訂購）當陷阱。「On the east coast.」重複 east。", "東側的電梯故障了。", ["那我們走樓梯吧。", "我在網路上訂的。", "在東岸。"]],
      ["How often do you visit the factory?", ["About once a month.", "It's a large factory.", "Since last spring."], 0, "How often 問頻率。「About once a month.」直接回答大約一個月一次。「It's a large factory.」重複 factory，講的是規模。「Since last spring.」答從什麼時候開始。", "你多久去一次工廠？", ["大約一個月一次。", "那是一間大工廠。", "從去年春天開始。"]],
      ["Where should I send the customer feedback forms?", ["Leave them with the receptionist.", "Most customers liked it.", "Before the end of the day."], 0, "Where 問送去哪裡。「Leave them with the receptionist.」說交給櫃檯人員，回答了地點。「Most customers liked it.」用 feedback 聯想到顧客反應當陷阱。「Before the end of the day.」答時間。", "顧客意見表該送到哪裡？", ["交給櫃檯人員就好。", "大部分顧客都喜歡。", "今天下班前。"]]
    ],
    p34: [
      { part: 3, title: "Conversation · Printer repair", lines: [
        ["W", "Hi, I'm calling from Atlas Design. Our color printer keeps jamming, and we have a large brochure order to finish by tomorrow.", "你好，我是 Atlas 設計公司。我們的彩色印表機一直卡紙，明天前還要完成一大批小冊子的訂單。"],
        ["M", "I'm sorry to hear that. Our technicians are all busy this morning, but someone can come by at two o'clock.", "很抱歉。我們的技術人員今天上午都在忙，下午兩點可以派人過去。"],
        ["W", "Two o'clock is a little late for us. Is there anything we can try in the meantime?", "兩點對我們來說有點晚。在那之前有什麼我們可以先試試的嗎？"],
        ["M", "Try using thicker paper. Thin paper often causes jams in that model. I'll also e-mail you our troubleshooting guide.", "試試改用比較厚的紙。那個機型用薄紙常常會卡紙。我也會把故障排除指南寄給你。"]],
        qs: [
          ["lmain", "What problem does the woman report?", ["A printer is not working properly.", "An order was delivered late.", "A brochure contains errors.", "A technician did not arrive."], 0, "她說彩色印表機一直卡紙。", "女士回報了什麼問題？", ["印表機無法正常運作。", "訂單晚到。", "小冊子有錯誤。", "技術人員沒來。"], "Our color printer keeps jamming"],
          ["lintent", "Why does the woman say, \"Two o'clock is a little late for us\"?", ["She is worried about a deadline.", "She wants to reschedule a meeting.", "She will be out of the office.", "She thinks the price is too high."], 0, "她明天前要完成大批訂單，兩點才修會影響進度，所以說太晚。", "女士為什麼說「兩點對我們來說有點晚」？", ["她擔心趕不上期限。", "她想改開會時間。", "她會不在辦公室。", "她覺得價格太貴。"], "we have a large brochure order to finish by tomorrow"],
          ["ldetail", "What does the man suggest?", ["Using a different type of paper", "Buying a new printer", "Calling another company", "Printing fewer brochures"], 0, "他建議改用比較厚的紙。", "男士建議什麼？", ["換用不同種類的紙", "買新印表機", "打給別家公司", "少印一點小冊子"], "Try using thicker paper."]
        ] },
      { part: 3, title: "Conversation · New schedule", lines: [
        ["M", "Lucy, did you see the new shift schedule for next month? I've been moved to the night shift on weekdays.", "Lucy，你看到下個月的新班表了嗎？我平日被排到夜班了。"],
        ["W", "I saw that. Isn't that a problem with your evening classes?", "我有看到。那不是會跟你晚上的課衝突嗎？"],
        ["M", "Yes, I have classes on Tuesday and Thursday nights. Would you be willing to switch shifts with me on those days?", "對，我週二和週四晚上有課。你願意那兩天跟我換班嗎？"],
        ["W", "Sure, I prefer working nights anyway. We just need to get approval from Mr. Grant before the schedule is finalized on Friday.", "可以啊，反正我比較喜歡上夜班。我們只要在週五班表定案前，取得 Grant 先生的同意就好。"]],
        qs: [
          ["ldetail", "What change has been made to the man's schedule?", ["He will work night shifts.", "He will work fewer hours.", "He will work on weekends.", "He will move to a new department."], 0, "他說平日被排到夜班。", "男士的班表有什麼改變？", ["他要上夜班。", "他的工時減少。", "他要週末上班。", "他要調到新部門。"], "I've been moved to the night shift on weekdays."],
          ["ldetail", "What does the man ask the woman to do?", ["Trade shifts with him", "Teach a class", "Talk to their manager", "Create a new schedule"], 0, "他問她願不願意那兩天跟他換班。", "男士請女士做什麼？", ["跟他換班", "教一堂課", "跟主管談", "排新的班表"], "Would you be willing to switch shifts with me on those days?"],
          ["ldetail", "What must the speakers do by Friday?", ["Get permission from a manager", "Submit a class assignment", "Train a new employee", "Post the new schedule"], 0, "要在週五班表定案前取得 Grant 先生同意。", "說話者週五前要做什麼？", ["取得主管同意", "交課堂作業", "訓練新員工", "公布新班表"], "We just need to get approval from Mr. Grant before the schedule is finalized on Friday."]
        ] },
      { part: 4, title: "Talk · Tour introduction", lines: [
        ["N", "Good morning, everyone, and welcome to the Bayview Chocolate Factory tour. My name is Ben, and I'll be your guide today. The tour lasts about forty-five minutes. First, we'll see how cocoa beans are roasted, and then we'll visit the room where our chocolate bars are wrapped. For safety reasons, please do not touch any of the machines. Photography is allowed, but please turn off your camera flash. At the end of the tour, everyone will receive a free sample in our gift shop.", "大家早安，歡迎參加 Bayview 巧克力工廠導覽。我是今天的導覽員 Ben。導覽大約四十五分鐘。首先我們會看可可豆怎麼烘焙，接著參觀巧克力棒的包裝室。為了安全起見，請不要碰觸任何機器。可以拍照，但請關掉相機閃光燈。導覽結束時，每個人都可以在禮品店領取免費試吃品。"]],
        qs: [
          ["lmain", "Who most likely is the speaker?", ["A tour guide", "A factory manager", "A store clerk", "A chef"], 0, "他說自己是今天的導覽員。", "說話者最可能是誰？", ["導覽員", "工廠經理", "店員", "廚師"], "I'll be your guide today"],
          ["ldetail", "What are the listeners asked not to do?", ["Touch the equipment", "Take pictures", "Eat in the factory", "Leave the group"], 0, "為了安全，請不要碰機器。拍照是可以的。", "聽眾被要求不要做什麼？", ["碰觸機器", "拍照", "在工廠裡吃東西", "離開團體"], "please do not touch any of the machines"],
          ["ldetail", "What will the listeners receive at the end of the tour?", ["A free sample", "A discount coupon", "A souvenir photo", "A gift bag"], 0, "導覽結束時每個人可以在禮品店領免費試吃品。", "聽眾在導覽結束時會得到什麼？", ["免費試吃品", "折價券", "紀念照片", "禮物袋"], "everyone will receive a free sample in our gift shop"]
        ] }
    ],
    p5: [
      ["vocab", "Ms. Klein was ------- for her outstanding work on the project.", ["praised", "priced", "prized", "prayed"], 0, "因為表現傑出而「受到讚揚」，用 praised。", "Klein 女士因為在專案上的傑出表現受到讚揚。", ["讚揚", "定價", "珍視", "祈禱"], [["outstanding", "傑出的"]]],
      ["pos", "The training program is designed to improve employees' communication ------- .", ["skills", "skillful", "skillfully", "skilled"], 0, "communication skills＝溝通技巧，所有格 employees' 後面要接名詞。", "這個訓練課程是為了提升員工的溝通技巧而設計的。", ["技巧 (n.)", "熟練的 (adj.)", "熟練地 (adv.)", "有技術的 (adj.)"], [["be designed to", "目的是"]]],
      ["tense", "The marketing team ------- on the new campaign since early March.", ["has been working", "is working", "worked", "works"], 0, "since + 過去時間點，強調從那時一直持續到現在，用現在完成進行式。", "行銷團隊從三月初就一直在做新的宣傳活動。", ["一直在做（現在完成進行式）", "正在做", "做了（過去式）", "做（現在式）"], [["campaign", "宣傳活動"]]],
      ["verbal", "The new software enables staff ------- documents more quickly.", ["to process", "processing", "process", "processed"], 0, "enable 人 to V＝讓某人能夠做某事。", "新軟體讓員工能更快處理文件。", ["處理（不定詞）", "處理（動名詞）", "處理（原形）", "處理（過去式）"], []],
      ["prep", "Visitors are not allowed to enter the laboratory ------- permission.", ["without", "within", "beyond", "above"], 0, "without permission＝未經許可。", "未經許可，訪客不得進入實驗室。", ["沒有", "在……之內", "超出", "在……之上"], [["laboratory", "實驗室"], ["permission", "許可"]]],
      ["conj", "Mr. Baker will attend the meeting ------- his flight arrives on time.", ["provided that", "even though", "so that", "in order to"], 0, "provided that＝只要、前提是。班機準時，他才能參加。in order to 後面要接原形動詞。", "只要班機準時抵達，Baker 先生就會參加會議。", ["只要", "即使", "以便", "為了（接原形動詞）"], []],
      ["voice", "The museum ------- to the public after a two-year renovation.", ["has been reopened", "has reopened to", "reopening", "is reopen"], 0, "博物館是「被重新開放」的，用現在完成被動式 has been reopened。", "博物館經過兩年整修後，已重新對外開放。", ["已被重新開放", "（多了 to）", "重新開放中", "（文法錯誤）"], [["renovation", "整修"]]],
      ["rel", "The building ------- the conference will be held is near the train station.", ["where", "which", "what", "who"], 0, "先行詞是地點 building，子句結構完整（the conference will be held），用關係副詞 where。", "舉行會議的那棟大樓靠近火車站。", ["在那裡", "（需當主詞或受詞）", "……的東西", "（指人）"], []],
      ["prep", "Please make sure all the windows are closed ------- leaving the office.", ["before", "until", "during", "since"], 0, "離開辦公室「之前」確認窗戶關好。", "離開辦公室前，請確認所有窗戶都關好。", ["在……之前", "直到", "在……期間", "自從"], []],
      ["agree", "Every one of the applicants ------- interviewed by the hiring committee.", ["was", "were", "have been", "are"], 0, "Every one of + 複數名詞，主詞是 one（單數），動詞用 was。", "每一位應徵者都由招募委員會面試過。", ["被（單數過去式）", "被（複數過去式）", "已經（複數）", "是（複數）"], [["hiring committee", "招募委員會"]]],
      ["comp", "This model is ------- the most affordable laptop in our store.", ["by far", "very", "so", "too"], 0, "強調最高級用 by far（遙遙領先）。very、so、too 不能修飾 the most。", "這款是本店目前最實惠的筆電。", ["遙遙領先地", "非常", "如此", "太"], [["affordable", "實惠的"]]],
      ["pron", "The two companies agreed to share the costs between ------- .", ["themselves", "them", "their", "theirs"], 0, "between themselves＝在雙方之間，主詞和受詞是同一群，用反身代名詞。", "兩家公司同意由雙方分攤費用。", ["他們自己", "他們（受格）", "他們的", "他們的（所有格代名詞）"], []],
      ["vocab", "The company will ------- all travel costs for the training workshop.", ["cover", "recover", "discover", "uncover"], 0, "cover the costs＝負擔費用。", "公司將負擔訓練工作坊的所有交通費用。", ["負擔", "恢復", "發現", "揭露"], []],
      ["pos", "The director gave a ------- speech at the opening ceremony.", ["memorable", "memory", "memorize", "memorably"], 0, "冠詞 a 和名詞 speech 之間要用形容詞 memorable。", "主任在開幕典禮上發表了令人難忘的演說。", ["令人難忘的 (adj.)", "記憶 (n.)", "記住 (v.)", "難忘地 (adv.)"], [["opening ceremony", "開幕典禮"]]],
      ["verbal", "Customers ------- in the new loyalty program will receive monthly discounts.", ["enrolled", "enrolling to", "enroll", "enrollment"], 0, "主要動詞是 will receive，空格修飾 Customers；「已加入計畫的顧客」用過去分詞 enrolled。", "加入新會員計畫的顧客每月可享折扣。", ["已加入的（過去分詞）", "（錯誤搭配）", "加入（原形）", "加入 (n.)"], [["loyalty program", "會員集點計畫"]]],
      ["prep", "The report must be submitted ------- the end of the month.", ["by", "until", "since", "within"], 0, "by＝最晚在……之前（截止期限）。until 表示動作持續到某時。", "報告必須在月底前提交。", ["最晚在……之前", "直到", "自從", "在……之內"], []],
      ["vocab", "The hotel's restaurant is ------- for its seafood dishes.", ["famous", "familiar", "favorite", "fashionable"], 0, "be famous for＝以……聞名。familiar 要接 with 或 to。", "這家飯店的餐廳以海鮮料理聞名。", ["有名的", "熟悉的", "最喜歡的", "時髦的"], []],
      ["conj","Mr. Novak will retire next year, ------- he plans to keep working as a consultant.",["but","so","or","for"],0,"退休和繼續當顧問語意轉折，用 but。","Novak 先生明年會退休，但他打算繼續擔任顧問。",["但是","所以","或者","因為"],[["retire","退休"],["consultant","顧問"]]],
      ["vocab", "Our sales figures have shown steady ------- over the past year.", ["growth", "grow", "grown", "growing"], 0, "形容詞 steady 後面要接名詞 growth。", "我們的銷售數字在過去一年穩定成長。", ["成長 (n.)", "成長 (v.)", "成長（過去分詞）", "成長中"], [["steady", "穩定的"]]],
      ["tense", "If the weather ------- good tomorrow, the picnic will take place in the park.", ["is", "will be", "was", "would be"], 0, "if 條件句表示未來時，if 子句用現在式代替未來式。", "如果明天天氣好，野餐會在公園舉行。", ["是（現在式）", "將是", "是（過去式）", "會是（假設）"], []]
    ],
    p6: [
      [{ title: "Letter", head: "Dear Ms. Alvarez,",
        text: "Thank you for your recent order from Lakeside Books. Unfortunately, one of the items you ordered, The History of Modern Design, is currently out of stock. We expect to [1] more copies within two weeks. [2] If you would prefer not to wait, we can cancel that item and refund your payment. The rest of your order was shipped yesterday and should arrive [3] three business days. We apologize for any inconvenience and appreciate your [4].\n\nSincerely,\nLakeside Books Customer Service",
        qs: [
          ["vocab", ["receive", "deceive", "perceive", "conceive"], 0, "預計兩週內「收到」更多庫存，用 receive。"],
          ["context", ["We will send the book to you as soon as it arrives.", "Our store has been open for twenty years.", "Many customers enjoy our monthly book club.", "Design books are very popular this year."], 0, "前句說兩週內會到貨，這句接著說到貨就寄出，最連貫。"],
          ["prep", ["within", "among", "between", "upon"], 0, "within three business days＝三個工作天內。"],
          ["vocab", ["understanding", "understand", "understood", "understandable"], 0, "所有格 your 後面要接名詞；appreciate your understanding＝感謝您的體諒。"]
        ] },
       { t: "Alvarez 女士您好：\n\n感謝您最近在 Lakeside 書店訂購。很抱歉，您訂的其中一本書《現代設計史》目前缺貨。我們預計兩週內會進更多貨。書一到貨，我們會馬上寄給您。如果您不想等，我們可以取消這本書並退款。訂單的其他品項已於昨天寄出，應在三個工作天內送達。造成不便敬請見諒，感謝您的體諒。\n\nLakeside 書店客服部 敬上",
         w: [["out of stock", "缺貨"], ["refund", "退款"], ["business day", "工作天"], ["appreciate", "感謝"]],
         q: [[["收到", "欺騙", "察覺", "構想"]],
           [["書一到貨，我們會馬上寄給您。", "本店已開業二十年。", "很多顧客喜歡我們的每月讀書會。", "設計類書籍今年很受歡迎。"], ["✓ 前句說兩週內會到貨，接著說到貨就寄出，最連貫。", "✗ 開業多久和缺貨處理無關。", "✗ 讀書會和這封信無關。", "✗ 書籍流行趨勢和處理訂單無關。"]],
           [["在……之內", "在……之中", "在……之間", "一……就"]], [["體諒 (n.)", "理解 (v.)", "被理解的", "可以理解的"]]] }],
      [{ title: "Memo", head: "To: All Staff\nFrom: Facilities Department\nSubject: Recycling program",
        text: "Starting next Monday, the company will introduce a new recycling program. Blue bins for paper and green bins for plastic and cans will be placed on every floor. Please do not put food waste in [1] bin. [2] Paper with staples or paper clips can be recycled, but please remove plastic covers first. The cleaning staff will empty the bins every Friday afternoon. [3] the program is successful, we plan to add bins for batteries and electronics later this year. Thank you for helping us [4] a greener workplace.",
        qs: [
          ["pron", ["either", "both", "neither", "each other"], 0, "兩種回收桶任何一個都不能丟廚餘：not ... either bin。neither 本身已是否定，不能和 not 連用。"],
          ["context", ["Containers for food waste are located in the kitchen on each floor.", "The cleaning company was founded in 2010.", "Paper prices have risen this year.", "Some employees work from home on Fridays."], 0, "前句說回收桶不能丟廚餘，這句接著說廚餘要丟哪裡，最連貫。"],
          ["conj", ["If", "Unless", "Although", "Whereas"], 0, "如果計畫成功，就會再增加回收桶，用 If。"],
          ["verbal", ["create", "creating", "created", "creation"], 0, "help 人 + 原形動詞：help us create。"]
        ] },
       { t: "從下週一開始，公司將推行新的回收計畫。每層樓都會放置藍色紙類回收桶，和綠色的塑膠、鋁罐回收桶。請不要把廚餘丟進任何一個回收桶。各樓層茶水間都有廚餘桶。有釘書針或迴紋針的紙可以回收，但請先拿掉塑膠封面。清潔人員每週五下午會清空回收桶。如果計畫成效良好，我們打算今年稍晚再增加電池和電子產品的回收桶。謝謝大家幫助我們打造更環保的工作環境。",
         w: [["recycling", "回收"], ["bin", "桶子"], ["food waste", "廚餘"], ["staple", "釘書針"]],
         q: [[["任一個（搭配 not）", "兩個都", "兩個都不（不能再加 not）", "彼此"]],
           [["各樓層茶水間都有廚餘桶。", "這家清潔公司成立於 2010 年。", "今年紙價上漲了。", "有些員工週五在家工作。"], ["✓ 前句說回收桶不能丟廚餘，接著說廚餘要丟哪裡，最自然。", "✗ 清潔公司的歷史和回收規定無關。", "✗ 紙價和回收規定無關。", "✗ 在家工作和回收規定無關。"]],
           [["如果", "除非", "雖然", "然而"]], [["打造（原形）", "打造（動名詞）", "打造（過去式）", "創造 (n.)"]]] }]
    ],
    p7: [
      [{ title: "Advertisement", text: "SUNRISE CLEANING SERVICES\n\nIs your office ready for a fresh start? Sunrise Cleaning Services has been keeping offices in the Springfield area spotless for over fifteen years.\n\nOur services include:\n- Daily or weekly office cleaning\n- Carpet and window cleaning\n- Deep cleaning after renovations\n\nAll of our cleaners are trained and insured, and we use only environmentally friendly products.\n\nNew customers who sign a six-month contract will receive their first month of service at half price. Call 555-0187 or visit www.sunrisecleaning.com for a free price estimate.",
        qs: [
          ["main", "What is being advertised?", ["A cleaning company", "An office furniture store", "A renovation company", "A carpet manufacturer"], 0, "廣告在介紹 Sunrise 清潔服務公司。", "這則廣告在宣傳什麼？", ["清潔公司", "辦公家具店", "裝修公司", "地毯製造商"], "SUNRISE CLEANING SERVICES"],
          ["detail", "What is mentioned about the company's products?", ["They are environmentally friendly.", "They are imported.", "They are sold online.", "They are made by the company."], 0, "他們只用環保產品。", "關於這家公司用的產品，文中提到什麼？", ["是環保的。", "是進口的。", "在網路上販售。", "是公司自己製造的。"], "we use only environmentally friendly products"],
          ["detail", "How can new customers get a discount?", ["By signing a long-term contract", "By calling before a certain date", "By ordering online", "By referring a friend"], 0, "新客戶簽六個月合約，第一個月半價。", "新客戶怎樣可以得到折扣？", ["簽長期合約", "在某個日期前打電話", "線上訂購", "推薦朋友"], "New customers who sign a six-month contract will receive their first month of service at half price."]
        ] },
       { t: "SUNRISE 清潔服務\n\n你的辦公室準備好煥然一新了嗎？Sunrise 清潔服務十五年來一直讓 Springfield 地區的辦公室保持一塵不染。\n\n我們的服務包括：\n- 每日或每週辦公室清潔\n- 地毯和窗戶清潔\n- 裝修後的深度清潔\n\n我們所有的清潔人員都受過訓練並有保險，而且只使用環保產品。\n\n新客戶簽六個月合約，第一個月服務半價。請撥 555-0187 或上 www.sunrisecleaning.com 索取免費估價。",
         w: [["spotless", "一塵不染的"], ["insured", "有保險的"], ["environmentally friendly", "環保的"], ["estimate", "估價"]] }],
      [{ title: "E-mail", text: "To: Kevin Walsh\nFrom: Naomi Brooks\nDate: November 3\nSubject: Annual report design\n\nDear Kevin,\n\nThank you for sending the first draft of the annual report design. Overall, the team is very happy with it. The charts are clear, and the new color scheme matches our brand well.\n\nWe do have a few requests. First, could you make the photos on pages 4 and 5 larger? Second, our CEO would like her message on page 2 to appear on a single page instead of continuing onto page 3. Finally, please use the updated logo that I have attached to this e-mail.\n\nWe need the final version by November 20 so that it can go to the printer on time. Let me know if that schedule will be a problem.\n\nBest regards,\nNaomi Brooks\nCommunications Director",
        qs: [
          ["main", "Why did Ms. Brooks write to Mr. Walsh?", ["To give feedback on a design", "To hire him for a new project", "To complain about a late delivery", "To invite him to a meeting"], 0, "她針對年報設計初稿提出意見和修改要求。", "Brooks 女士為什麼寫信給 Walsh 先生？", ["對設計稿提供意見", "雇用他做新案子", "抱怨延遲交件", "邀請他開會"], "Thank you for sending the first draft of the annual report design."],
          ["detail", "What does the team like about the draft?", ["The charts", "The photos", "The CEO's message", "The page layout"], 0, "她說圖表很清楚，配色也符合品牌。", "團隊喜歡初稿的哪一部分？", ["圖表", "照片", "執行長的話", "版面"], "The charts are clear"],
          ["detail", "What did Ms. Brooks include with the e-mail?", ["A new logo", "A list of photos", "A printing schedule", "A contract"], 0, "她附上了更新後的商標。", "Brooks 女士在信中附上了什麼？", ["新的商標", "照片清單", "印刷時程", "合約"], "please use the updated logo that I have attached to this e-mail"],
          ["infer", "What is suggested about the annual report?", ["It will be printed after November 20.", "It is written by Mr. Walsh.", "It has only three pages.", "It will be published online only."], 0, "11 月 20 日要交定稿，才能準時送印，所以印刷會在那之後。", "文中暗示這份年報怎樣？", ["會在 11 月 20 日之後印刷。", "是 Walsh 先生寫的。", "只有三頁。", "只會在網路上發布。"], "We need the final version by November 20 so that it can go to the printer on time."]
        ] },
       { t: "收件人：Kevin Walsh\n寄件人：Naomi Brooks\n日期：11 月 3 日\n主旨：年報設計\n\nKevin 你好：\n\n謝謝你寄來年報設計的初稿。整體來說，團隊非常滿意。圖表很清楚，新的配色也很符合我們的品牌。\n\n我們有幾個要求。第一，可以把第 4、5 頁的照片放大嗎？第二，執行長希望她在第 2 頁的話放在同一頁，不要延續到第 3 頁。最後，請使用我附在這封信裡的新版商標。\n\n我們需要在 11 月 20 日前拿到定稿，才能準時送印。如果時程有問題請告訴我。\n\n傳播總監 Naomi Brooks 敬上",
         w: [["draft", "草稿"], ["color scheme", "配色"], ["attach", "附加"], ["go to the printer", "送印"]] }],
      [{ title: "Schedule + E-mail", text: "PASSAGE 1 — Conference schedule\n\nNorthern Retail Conference — Day 1 (Hall A)\n\n9:00 A.M. — Opening remarks: Diane Foster, Conference Director\n9:30 A.M. — Trends in Online Shopping: Paul Nguyen\n11:00 A.M. — Building Customer Loyalty: Sandra Ortiz\n1:30 P.M. — Managing Store Staff: Victor Hale\n3:00 P.M. — Panel discussion: The Future of Retail\n\nLunch will be served from 12:00 to 1:30 P.M. in the main dining room.\n\nPASSAGE 2 — E-mail\n\nTo: Diane Foster\nFrom: Sandra Ortiz\nDate: May 2\nSubject: My session\n\nDear Ms. Foster,\n\nI'm afraid my flight to the conference has been changed, and I will not arrive until noon on Day 1. Would it be possible to switch my session with the speaker in the 1:30 time slot? I have already contacted him, and he said he would be happy to present in the morning instead.\n\nAlso, I would like to use a short video during my talk. Could you confirm that Hall A has speakers for audio?\n\nThank you,\nSandra Ortiz",
        qs: [
          ["main", "What is the main purpose of the e-mail?", ["To request a schedule change", "To cancel a presentation", "To register for a conference", "To book a flight"], 0, "Ortiz 女士因為班機改了，請求和下午的講者對調時段。", "這封 e-mail 的主要目的是什麼？", ["請求更改時程", "取消演講", "報名會議", "訂機票"], "Would it be possible to switch my session with the speaker in the 1:30 time slot?"],
          ["infer", "Who has agreed to present in the morning?", ["Victor Hale", "Paul Nguyen", "Diane Foster", "Sandra Ortiz"], 0, "雙篇比對：1:30 的講者是 Victor Hale，Ortiz 說對方已經同意改到早上。", "誰同意改到早上演講？", ["Victor Hale", "Paul Nguyen", "Diane Foster", "Sandra Ortiz"], "1:30 P.M. — Managing Store Staff: Victor Hale"],
          ["detail", "What is the topic of Ms. Ortiz's session?", ["Customer loyalty", "Online shopping", "Staff management", "The future of retail"], 0, "課表上 Ortiz 的主題是建立顧客忠誠度。", "Ortiz 女士演講的主題是什麼？", ["顧客忠誠度", "網路購物", "員工管理", "零售業的未來"], "11:00 A.M. — Building Customer Loyalty: Sandra Ortiz"],
          ["detail", "What does Ms. Ortiz ask Ms. Foster to confirm?", ["That a room has audio equipment", "That lunch will be provided", "That her flight has been booked", "That her slides were received"], 0, "她想播影片，所以問 A 廳有沒有喇叭。", "Ortiz 女士請 Foster 女士確認什麼？", ["會場有音響設備", "會提供午餐", "她的機票已訂好", "已收到她的投影片"], "Could you confirm that Hall A has speakers for audio?"],
          ["infer", "When will Ms. Ortiz most likely give her talk?", ["At 1:30 P.M.", "At 9:30 A.M.", "At 11:00 A.M.", "At 3:00 P.M."], 0, "雙篇比對：她中午才到，請求換到 1:30 的時段，而對方已同意，所以最可能在 1:30 演講。", "Ortiz 女士最可能幾點演講？", ["下午 1:30", "上午 9:30", "上午 11:00", "下午 3:00"], "I will not arrive until noon on Day 1"]
        ] },
       { t: "第 1 篇：會議議程\n\n北方零售業會議 — 第 1 天（A 廳）\n\n上午 9:00 — 開幕致詞：會議總監 Diane Foster\n上午 9:30 — 網購趨勢：Paul Nguyen\n上午 11:00 — 建立顧客忠誠度：Sandra Ortiz\n下午 1:30 — 門市員工管理：Victor Hale\n下午 3:00 — 座談：零售業的未來\n\n午餐 12:00 到 1:30 在主餐廳供應。\n\n第 2 篇：e-mail\n\n收件人：Diane Foster\n寄件人：Sandra Ortiz\n日期：5 月 2 日\n主旨：我的演講\n\nFoster 女士您好：\n\n很抱歉，我去參加會議的班機改了，第 1 天中午才會到。有可能把我的時段和 1:30 那位講者對調嗎？我已經聯絡過他，他說很樂意改到早上演講。\n\n另外，我演講時想播一段短片。可以請您確認 A 廳有播放聲音的喇叭嗎？\n\n謝謝，\nSandra Ortiz",
         w: [["opening remarks", "開幕致詞"], ["loyalty", "忠誠度"], ["panel discussion", "座談會"], ["time slot", "時段"]] }]
    ]
  });
})();
