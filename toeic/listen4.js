/* 聽力練習擴充（2026.12）：Part 2 共 30 題、Part 3 共 5 組、Part 4 共 3 組。
   放在 mock.js 後面載入，音檔編號接在模考卷後面（p2-166 起、p34-55 起）。 */
(function () {
  const add2 = (q, opts, ans, expl, qz, oz) => { P2.push([q, opts, ans, expl]); ZH2.push([qz, oz]); };

  /* ---------- Part 2 ---------- */
  add2("When will the renovation be finished?", ["Not until the end of next month.", "It's a nice location.", "Yes, it's finished."], 0, "When 問時間。「Not until the end of next month.」說要到下個月底才會好。「It's a nice location.」用 renovation 聯想到地點當陷阱。「Yes, it's finished.」Wh 問句不能用 Yes 回答。", "整修什麼時候會完成？", ["要到下個月底。", "那個地點很好。", "對，完成了。"]);
  add2("Where do you keep the spare keys?", ["Ask the building manager.", "Yes, I'll keep them.", "Key information."], 0, "Where 問地點。「Ask the building manager.」叫對方去問大樓管理員，是間接回答。「Yes, I'll keep them.」Wh 問句不能用 Yes 回答，又重複 keep。「Key information.」用 key 的另一個意思（重要的）當陷阱。", "備用鑰匙放在哪裡？", ["問大樓管理員。", "好，我會收著。", "重要資訊。"]);
  add2("Who's leading the training session tomorrow?", ["Someone from the IT department.", "It leads to the main hall.", "At ten o'clock."], 0, "Who 問人。「Someone from the IT department.」說是 IT 部門的人。「It leads to the main hall.」用 lead 的另一個意思（通往）當陷阱。「At ten o'clock.」答時間。", "明天的訓練課程由誰主持？", ["IT 部門的人。", "它通往大廳。", "十點。"]);
  add2("Why did you take the train instead of driving?", ["My car is being repaired.", "It was a long training.", "About an hour."], 0, "Why 問原因。「My car is being repaired.」說車在修，回答了原因。「It was a long training.」用 training 和 train 相近當陷阱。「About an hour.」答時間長度。", "你為什麼搭火車而不開車？", ["我的車在修。", "那是很長的訓練。", "大約一小時。"]);
  add2("How did you hear about our company?", ["A friend recommended you.", "I can't hear you well.", "Since last year."], 0, "How 問管道。「A friend recommended you.」說朋友推薦的。「I can't hear you well.」重複 hear，意思變成聽不清楚。「Since last year.」答時間。", "您是怎麼知道我們公司的？", ["朋友推薦的。", "我聽不太清楚你說話。", "從去年開始。"]);
  add2("Which form do I need to fill out?", ["The blue one on the counter.", "It's a good formula.", "I filled the tank."], 0, "Which 問哪一張。「The blue one on the counter.」說櫃檯上藍色那張。「It's a good formula.」用 formula 和 form 相近當陷阱。「I filled the tank.」用 fill 的另一個用法（加滿）當陷阱。", "我要填哪一張表格？", ["櫃檯上藍色那張。", "那是好配方。", "我加滿油了。"]);
  add2("What's the password for the guest Wi-Fi?", ["It's posted by the reception desk.", "Yes, I passed the test.", "The guests arrived early."], 0, "What 問密碼。「It's posted by the reception desk.」說貼在櫃檯旁，間接回答。「Yes, I passed the test.」用 passed 和 password 相近當陷阱。「The guests arrived early.」重複 guest。", "訪客 Wi-Fi 的密碼是什麼？", ["貼在櫃檯旁邊。", "對，我考過了。", "客人提早到了。"]);
  add2("How many copies of the agenda do you need?", ["One for each participant.", "I'll copy you on the e-mail.", "It's on the agenda."], 0, "How many 問數量。「One for each participant.」說每位參加者一份。「I'll copy you on the e-mail.」用 copy 的另一個意思（副本）當陷阱。「It's on the agenda.」重複 agenda。", "議程你需要幾份？", ["每位參加者一份。", "我會把那封信副本給你。", "在議程上。"]);
  add2("Haven't you finished the budget proposal?", ["I'm waiting for the final figures.", "It's a big budget.", "Yes, I proposed it."], 0, "否定問句問做完沒。「I'm waiting for the final figures.」說還在等最後數字，也就是還沒完成。「It's a big budget.」重複 budget。「Yes, I proposed it.」用 propose 和 proposal 相近，意思不對。", "預算提案你不是還沒做完嗎？", ["我在等最後的數字。", "那是很大的預算。", "對，我提議的。"]);
  add2("Is the new copier easy to use?", ["The instructions are very clear.", "A copy of the contract.", "Yes, it's used often."], 0, "問好不好用。「The instructions are very clear.」說說明很清楚，暗示好用。「A copy of the contract.」用 copy 和 copier 相近當陷阱。「Yes, it's used often.」Yes 看似回答，後面卻在講常被使用，沒說好不好用。", "新的影印機好用嗎？", ["說明寫得很清楚。", "一份合約副本。", "對，常常有人用。"]);
  add2("You've already met the new director, haven't you?", ["Not yet, but I will on Friday.", "The meeting was directed well.", "Yes, it's new."], 0, "附加問句問見過沒。「Not yet, but I will on Friday.」說還沒，週五會見。「The meeting was directed well.」用 direct 和 director 相近當陷阱。「Yes, it's new.」重複 new，主詞也不對。", "你已經見過新主任了，對吧？", ["還沒，但週五會見到。", "那場會議主持得很好。", "對，那是新的。"]);
  add2("Did the package arrive this morning?", ["It's on your desk.", "We're packing now.", "In the morning paper."], 0, "問包裹到了沒。「It's on your desk.」說在你桌上，也就是到了。「We're packing now.」用 pack 和 package 相近當陷阱。「In the morning paper.」重複 morning。", "包裹今天早上到了嗎？", ["在你桌上。", "我們正在打包。", "在晨報上。"]);
  add2("Should I book a table for six or eight people?", ["Two more people just signed up.", "I read that book.", "Yes, you should."], 0, "選擇問句。「Two more people just signed up.」說又多兩個人報名，暗示訂八人，是間接選擇。「I read that book.」用 book 的另一個意思（書）當陷阱。「Yes, you should.」選擇問句不能用 Yes 回答。", "我該訂六人桌還是八人桌？", ["剛又有兩個人報名。", "我讀過那本書。", "對，你應該。"]);
  add2("Would you like a paper copy or a digital file?", ["The digital file is fine.", "It's on recycled paper.", "Yes, I'd like one."], 0, "選擇問句。「The digital file is fine.」直接選了電子檔。「It's on recycled paper.」重複 paper。「Yes, I'd like one.」選擇問句不能用 Yes 回答。", "你要紙本還是電子檔？", ["電子檔就好。", "是印在再生紙上的。", "對，我要一份。"]);
  add2("Can you cover my shift on Saturday?", ["Sure, what time do you start?", "It's covered in snow.", "I shifted the desk."], 0, "請求代班。「Sure, what time do you start?」答應並問幾點開始。「It's covered in snow.」用 cover 的另一個意思（覆蓋）當陷阱。「I shifted the desk.」用 shift 的另一個意思（移動）當陷阱。", "週六可以幫我代班嗎？", ["好啊，你幾點開始？", "被雪覆蓋了。", "我把桌子挪了。"]);
  add2("Why don't we post the job opening online?", ["That would reach more applicants.", "The post office is closed.", "Because it's open."], 0, "Why don't we 是提議。「That would reach more applicants.」贊成並說能接觸更多應徵者。「The post office is closed.」用 post 的另一個意思（郵局）當陷阱。「Because it's open.」把提議當成問原因，又重複 open。", "我們何不把職缺放到網路上？", ["那樣能接觸到更多應徵者。", "郵局關門了。", "因為它是開著的。"]);
  add2("Would you mind turning down the music?", ["Sorry, I'll do it right away.", "Turn left at the light.", "I don't mind the rain."], 0, "Would you mind 是客氣的請求。「Sorry, I'll do it right away.」道歉並馬上照做。「Turn left at the light.」重複 turn，意思是轉彎。「I don't mind the rain.」重複 mind。", "可以把音樂關小聲一點嗎？", ["抱歉，我馬上關。", "在紅綠燈左轉。", "我不在意下雨。"]);
  add2("Let's review the contract before we sign it.", ["Good idea. I'll print a copy.", "He signed up yesterday.", "A movie review."], 0, "直述句提議先看合約。「Good idea. I'll print a copy.」贊成並說要印一份。「He signed up yesterday.」用 sign up 和 sign 相近當陷阱。「A movie review.」用 review 的另一個意思（評論）當陷阱。", "我們簽約前先看一下合約吧。", ["好主意，我去印一份。", "他昨天報名了。", "一篇影評。"]);
  add2("The client wants the report a day earlier.", ["I'll ask the team to work late.", "Every day at noon.", "He reported it early."], 0, "直述句告知截止提前。「I'll ask the team to work late.」說要請團隊加班，是合理的反應。「Every day at noon.」重複 day。「He reported it early.」重複 report 和 early。", "客戶要提早一天拿到報告。", ["我請團隊加班。", "每天中午。", "他很早就回報了。"]);
  add2("I left my umbrella at the restaurant.", ["I'll call them for you.", "Turn left at the corner.", "It's a great restaurant."], 0, "直述句說傘忘在餐廳。「I'll call them for you.」說幫忙打給餐廳，最自然。「Turn left at the corner.」用 left 的另一個意思（左邊）當陷阱。「It's a great restaurant.」重複 restaurant。", "我把雨傘忘在餐廳了。", ["我幫你打給他們。", "在轉角左轉。", "那家餐廳很棒。"]);
  add2("The sales figures look better this quarter.", ["The new campaign really helped.", "A quarter of the staff.", "It looks like rain."], 0, "直述句說業績變好。「The new campaign really helped.」說明新的宣傳活動有效，是自然回應。「A quarter of the staff.」用 quarter 的另一個意思（四分之一）當陷阱。「It looks like rain.」重複 look。", "這一季的業績看起來比較好。", ["新的宣傳活動真的有幫助。", "四分之一的員工。", "看起來要下雨了。"]);
  add2("What time does the museum close today?", ["It's open late on Fridays.", "Close to the station.", "A history museum."], 0, "What time 問時間。「It's open late on Fridays.」說週五開得比較晚，間接回答。「Close to the station.」用 close 的另一個意思（靠近）當陷阱。「A history museum.」重複 museum。", "博物館今天幾點關門？", ["週五開到比較晚。", "靠近車站。", "一間歷史博物館。"]);
  add2("Who do I talk to about changing my schedule?", ["Your team leader can help.", "We talked about it yesterday.", "A new schedule."], 0, "Who 問該找誰。「Your team leader can help.」說找你的組長。「We talked about it yesterday.」重複 talk。「A new schedule.」重複 schedule。", "要改班表我該找誰？", ["你的組長可以幫忙。", "我們昨天談過了。", "新的班表。"]);
  add2("Where's the closest place to get lunch?", ["There's a deli across the street.", "Around noon.", "I'll get it for you."], 0, "Where 問地點。「There's a deli across the street.」說對街有熟食店。「Around noon.」答時間。「I'll get it for you.」重複 get，像在答應幫忙拿東西。", "最近能吃午餐的地方在哪？", ["對街有一家熟食店。", "中午左右。", "我幫你拿。"]);
  add2("Aren't you going to the trade fair next week?", ["I have to stay for an audit.", "It was a fair price.", "Next to the convention center."], 0, "否定問句問會不會去。「I have to stay for an audit.」說要留下來應付稽核，也就是不去。「It was a fair price.」用 fair 的另一個意思（合理的）當陷阱。「Next to the convention center.」答地點。", "你下週不是要去商展嗎？", ["我得留下來應付稽核。", "價格很合理。", "在會議中心旁邊。"]);
  add2("Has the shipment been delayed again?", ["Yes, because of the weather.", "It was shipped by air.", "I'll delay the meeting."], 0, "問貨是不是又延誤了。「Yes, because of the weather.」說是，因為天氣。「It was shipped by air.」重複 ship，講運送方式。「I'll delay the meeting.」重複 delay，主角換成會議。", "貨又延誤了嗎？", ["對，因為天氣。", "是空運的。", "我會延後會議。"]);
  add2("How long is the warranty on this laptop?", ["Two years from the purchase date.", "It's quite heavy.", "About ten inches long."], 0, "How long 問保固多久。「Two years from the purchase date.」直接回答兩年。「It's quite heavy.」講重量。「About ten inches long.」用 long 的另一個意思（長度）當陷阱。", "這台筆電保固多久？", ["從購買日起兩年。", "滿重的。", "大約十吋長。"]);
  add2("Could you send me the meeting notes?", ["I already shared them with everyone.", "Yes, a note of thanks.", "In the meeting room."], 0, "請求寄筆記。「I already shared them with everyone.」說已經分享給大家了。「Yes, a note of thanks.」用 note 的另一個意思（短箋）當陷阱。「In the meeting room.」重複 meeting，答地點。", "可以把會議記錄寄給我嗎？", ["我已經分享給大家了。", "對，一張感謝卡。", "在會議室。"]);
  add2("Is it going to rain this afternoon?", ["I didn't check the forecast.", "The train is late.", "Yes, it's a rain jacket."], 0, "問下午會不會下雨。「I didn't check the forecast.」說沒看氣象預報，表示不知道，是自然的回答。「The train is late.」用 train 和 rain 押韻當陷阱。「Yes, it's a rain jacket.」重複 rain，在講雨衣。", "今天下午會下雨嗎？", ["我沒看氣象預報。", "火車誤點了。", "對，那是件雨衣。"]);
  add2("The printer is making a strange noise.", ["Let's call the technician.", "It's a strange story.", "I printed it yesterday."], 0, "直述句說印表機有怪聲。「Let's call the technician.」提議找技術人員，最自然。「It's a strange story.」重複 strange。「I printed it yesterday.」用 print 和 printer 聯想當陷阱。", "印表機發出奇怪的聲音。", ["我們找技術人員吧。", "那是個奇怪的故事。", "我昨天印好了。"]);

  /* ---------- Part 3／4 ---------- */
  P34.push(
    { part: 3, title: "Conversation · Conference registration", lines: [
      ["W", "Hi, I registered for the marketing conference next month, but I need to change my registration from three days to just one.", "你好，我報名了下個月的行銷研討會，但我想把報名從三天改成只參加一天。"],
      ["M", "That's no problem. Which day would you like to attend?", "沒問題。您想參加哪一天？"],
      ["W", "The second day, please. That's when the session on social media advertising is scheduled.", "第二天，那天有社群媒體廣告的場次。"],
      ["M", "All right. I'll refund the difference to your credit card. You should see it within five business days.", "好的。我會把差額退到您的信用卡，五個工作天內應該會看到。"]],
      qs: [
        ["lmain", "Why is the woman calling?", ["To change a registration", "To cancel a hotel booking", "To ask about a speaker", "To register a colleague"], 0, "她說想把報名從三天改成一天。", "女士為什麼打電話？", ["更改報名", "取消飯店訂房", "詢問講者", "幫同事報名"], "I need to change my registration from three days to just one"],
        ["ldetail", "Why does the woman choose the second day?", ["A session she is interested in is scheduled then.", "It is cheaper.", "She is busy on the other days.", "Her company prefers it."], 0, "第二天有社群媒體廣告的場次。", "女士為什麼選第二天？", ["那天有她感興趣的場次。", "比較便宜。", "其他天她很忙。", "公司比較偏好那天。"], "That's when the session on social media advertising is scheduled."],
        ["ldetail", "What does the man say he will do?", ["Issue a partial refund", "Send a new ticket", "Call her manager", "Reserve a seat"], 0, "他會把差額退到信用卡。", "男士說他會做什麼？", ["退還部分款項", "寄新票", "打給她的主管", "幫她保留座位"], "I'll refund the difference to your credit card."]
      ] },
    { part: 3, title: "Conversation · Broken air conditioner", lines: [
      ["M", "Excuse me, Linda. The air conditioner in the conference room isn't working, and we have clients coming at two.", "Linda，打擾一下。會議室的冷氣壞了，客戶兩點要來。"],
      ["W", "I'll call maintenance, but they're usually busy on Fridays. Could you use the small meeting room on the fifth floor instead?", "我會打給維修部，但他們週五通常很忙。你可以改用五樓的小會議室嗎？"],
      ["M", "We have eight people coming. I'm not sure we'll all fit.", "我們有八個人要來，我不確定坐不坐得下。"],
      ["W", "It seats ten. I'll book it for you now and put a sign on the conference room door.", "可以坐十個人。我現在幫你訂，再在會議室門上貼張告示。"]],
      qs: [
        ["ldetail", "What problem does the man mention?", ["Some equipment is not working.", "A client canceled a meeting.", "A room is too small.", "He forgot some documents."], 0, "會議室的冷氣壞了。", "男士提到什麼問題？", ["設備故障。", "客戶取消會議。", "房間太小。", "他忘了帶文件。"], "The air conditioner in the conference room isn't working"],
        ["lintent", "Why does the man say, \"We have eight people coming\"?", ["He is worried a room is too small.", "He wants to order lunch.", "He is asking for more chairs.", "He wants to postpone the meeting."], 0, "女士建議用小會議室，他說有八個人要來，是擔心坐不下。", "男士為什麼說「我們有八個人要來」？", ["他擔心房間太小。", "他想訂午餐。", "他要更多椅子。", "他想延後會議。"], "I'm not sure we'll all fit."],
        ["ldetail", "What will the woman do next?", ["Reserve a room", "Repair the air conditioner", "Greet the clients", "Move some chairs"], 0, "她說現在幫他訂小會議室。", "女士接下來會做什麼？", ["預約房間", "修冷氣", "接待客戶", "搬椅子"], "I'll book it for you now"]
      ] },
    { part: 3, title: "Conversation · Bookstore order", lines: [
      ["W", "Good morning. I ordered a cookbook from your store last week. I was told it would arrive by Monday, but I haven't heard anything.", "早安。我上週在你們店裡訂了一本食譜，說週一前會到，但我一直沒收到通知。"],
      ["M", "Let me look that up. Ah, it seems the publisher sent it to our other branch by mistake.", "我查一下。啊，看起來出版社不小心寄到我們另一家分店了。"],
      ["W", "Oh, I see. Is that branch far from here?", "喔，原來如此。那家分店離這裡遠嗎？"],
      ["M", "It's downtown, but you don't need to go there. We'll have it transferred here by tomorrow afternoon, and I'll give you a ten percent discount for the trouble.", "在市中心，不過您不用跑一趟。我們明天下午前會把書調過來，為了造成您的麻煩，我給您打九折。"]],
      qs: [
        ["lmain", "Why is the woman visiting the store?", ["To ask about an order", "To return a book", "To apply for a job", "To buy a gift"], 0, "她訂的書沒到，來問狀況。", "女士為什麼來店裡？", ["詢問訂單", "退書", "應徵工作", "買禮物"], "I ordered a cookbook from your store last week."],
        ["ldetail", "What caused the problem?", ["A book was sent to the wrong location.", "A book is out of print.", "The woman's payment failed.", "The store is closed on Mondays."], 0, "出版社不小心寄到另一家分店。", "問題的原因是什麼？", ["書寄錯地點。", "書絕版了。", "女士付款失敗。", "書店週一公休。"], "the publisher sent it to our other branch by mistake"],
        ["ldetail", "What does the man offer the woman?", ["A discount", "A free cookbook", "Home delivery", "A store membership"], 0, "他說給她打九折。", "男士提供女士什麼？", ["折扣", "免費食譜", "送貨到府", "書店會員"], "I'll give you a ten percent discount for the trouble"]
      ] },
    { part: 3, title: "Conversation · Project deadline", lines: [
      ["W", "James, Mr. Ito just called. He wants the website design by Wednesday instead of Friday.", "James，伊藤先生剛打來，他要網站設計週三就交，不是週五。"],
      ["M", "Wednesday? We still have the mobile version to finish.", "週三？我們手機版還沒做完。"],
      ["M2", "I could help with that. My project with the bank was just postponed, so I have some free time this week.", "我可以幫忙。我和銀行那個案子剛好延期了，這週有空。"],
      ["W", "That would be great, Ken. James, can you show him what's left to do this afternoon?", "那太好了，Ken。James，你今天下午可以跟他說明還剩哪些工作嗎？"]],
      qs: [
        ["ldetail", "What did Mr. Ito request?", ["An earlier deadline", "A lower price", "A new designer", "A meeting on Friday"], 0, "他要週三就交，比原本週五早。", "伊藤先生要求什麼？", ["提早交件", "降價", "換設計師", "週五開會"], "He wants the website design by Wednesday instead of Friday."],
        ["linfer", "Why is Ken available to help?", ["Another project was delayed.", "He just finished a training course.", "He is a new employee.", "His client canceled a contract."], 0, "他和銀行的案子延期了，所以有空。", "Ken 為什麼有空幫忙？", ["另一個案子延後了。", "他剛上完訓練課。", "他是新員工。", "他的客戶取消合約。"], "My project with the bank was just postponed"],
        ["ldetail", "What is James asked to do this afternoon?", ["Explain the remaining work", "Call Mr. Ito", "Finish the mobile version alone", "Prepare an invoice"], 0, "女士請 James 下午跟 Ken 說明還剩哪些工作。", "James 被要求下午做什麼？", ["說明剩下的工作", "打給伊藤先生", "自己做完手機版", "準備請款單"], "can you show him what's left to do this afternoon?"]
      ] },
    { part: 3, title: "Conversation · Joining a gym", lines: [
      ["M", "Hi, I'm interested in joining the gym. Could you tell me about your membership options?", "你好，我想加入健身房。可以介紹一下你們的會員方案嗎？"],
      ["W", "Sure. We have a monthly plan for fifty dollars, or an annual plan that works out to about forty dollars a month.", "當然。我們有月繳方案五十美元，或年繳方案，平均下來每月大約四十美元。"],
      ["M", "The annual plan sounds good, but I travel a lot for work. What if I'm away for a few weeks?", "年繳聽起來不錯，但我常出差。如果我好幾週不在呢？"],
      ["W", "Annual members can freeze their membership for up to two months a year at no charge. Would you like a tour of the facilities first?", "年繳會員每年可以免費暫停會籍最多兩個月。要不要先參觀一下設施？"]],
      qs: [
        ["lmain", "Where most likely are the speakers?", ["At a fitness center", "At a travel agency", "At a bank", "At a hotel"], 0, "男士說想加入健身房，在詢問會員方案。", "說話者最可能在哪裡？", ["健身中心", "旅行社", "銀行", "飯店"], "I'm interested in joining the gym."],
        ["ldetail", "What concern does the man mention?", ["He often travels for work.", "The price is too high.", "The gym is far from his home.", "He has an injury."], 0, "他說自己常出差。", "男士提到什麼顧慮？", ["他常因工作出差。", "價格太高。", "健身房離家很遠。", "他受傷了。"], "I travel a lot for work"],
        ["ldetail", "What does the woman offer to do?", ["Show the man around", "Give the man a discount", "Call the manager", "Sign the man up for a class"], 0, "她問他要不要先參觀設施。", "女士主動提議做什麼？", ["帶男士參觀", "給男士折扣", "打給經理", "幫男士報名課程"], "Would you like a tour of the facilities first?"]
      ] },
    { part: 4, title: "Talk · Weather report", lines: [
      ["N", "Good morning, and here's your weather update for the Riverside area. Heavy rain is expected to continue through this afternoon, so drivers should be careful on the highway. The rain will stop by this evening, and tomorrow will be sunny with temperatures reaching twenty-five degrees. That's perfect weather for the Riverside Food Festival, which opens tomorrow at ten in Central Park. I'll be back with another update at noon.", "早安，以下是 Riverside 地區的天氣報告。大雨預計會持續到今天下午，開車上高速公路的人請小心。雨會在傍晚前停，明天晴朗，氣溫會到二十五度，正適合明天早上十點在中央公園開幕的 Riverside 美食節。中午我會再為您帶來最新報告。"]],
      qs: [
        ["ldetail", "What are drivers advised to do?", ["Be careful on the highway", "Avoid downtown", "Leave home early", "Use public transportation"], 0, "大雨持續，開車上高速公路要小心。", "駕駛人被建議做什麼？", ["在高速公路上小心", "避開市中心", "早點出門", "搭大眾運輸"], "drivers should be careful on the highway"],
        ["ldetail", "What will the weather be like tomorrow?", ["Sunny", "Rainy", "Windy", "Snowy"], 0, "明天晴朗。", "明天天氣如何？", ["晴天", "雨天", "颳風", "下雪"], "tomorrow will be sunny"],
        ["ldetail", "What will happen tomorrow?", ["A festival will open.", "A highway will close.", "A park will be renovated.", "A new restaurant will open."], 0, "明天早上十點美食節在中央公園開幕。", "明天會發生什麼事？", ["一場節慶會開幕。", "一條高速公路會封閉。", "一座公園會整修。", "一家新餐廳會開幕。"], "the Riverside Food Festival, which opens tomorrow at ten in Central Park"]
      ] },
    { part: 4, title: "Talk · Voicemail from a clinic", lines: [
      ["N", "Hello, this message is for Ms. Patel. This is Kevin from Lakeside Dental Clinic. I'm calling to remind you of your appointment with Dr. Brown on Thursday at three P.M. Please arrive fifteen minutes early to fill out a new patient form. Also, our parking lot is being repaved this week, so you'll need to park on Oak Street. If you need to reschedule, please call us at least twenty-four hours in advance.", "您好，這通留言是給 Patel 女士的。我是 Lakeside 牙醫診所的 Kevin。打來提醒您週四下午三點和 Brown 醫師的預約。請提早十五分鐘到，填寫新病患表格。另外，本週我們的停車場在重新鋪路，請您停在 Oak 街。如需改期，請至少提前二十四小時來電。"]],
      qs: [
        ["lmain", "What is the purpose of the call?", ["To remind a patient of an appointment", "To cancel an appointment", "To announce a new dentist", "To request a payment"], 0, "打來提醒週四的預約。", "這通電話的目的是什麼？", ["提醒病患預約", "取消預約", "宣布新牙醫到職", "要求付款"], "I'm calling to remind you of your appointment"],
        ["ldetail", "Why should Ms. Patel arrive early?", ["To complete a form", "To meet a new doctor", "To find parking", "To pay a bill"], 0, "提早十五分鐘填新病患表格。", "Patel 女士為什麼要提早到？", ["填表格", "見新醫師", "找停車位", "付帳單"], "Please arrive fifteen minutes early to fill out a new patient form."],
        ["ldetail", "What is mentioned about the parking lot?", ["It is being repaved.", "It is free on Thursdays.", "It is full in the afternoon.", "It has moved to Oak Street."], 0, "停車場本週在重新鋪路。", "關於停車場，提到了什麼？", ["正在重新鋪路。", "週四免費。", "下午都停滿。", "搬到 Oak 街。"], "our parking lot is being repaved this week"]
      ] },
    { part: 4, title: "Talk · Company meeting", lines: [
      ["N", "Thanks for coming, everyone. I have some exciting news. Starting next month, our company will offer flexible working hours. You'll be able to start work any time between seven and ten in the morning, as long as you work eight hours a day. We made this decision after reviewing the results of last year's employee survey. Before the new system begins, please discuss your preferred schedule with your manager by the end of this week.", "謝謝大家來。我有個好消息。從下個月開始，公司將實施彈性工時。只要每天工作八小時，早上七點到十點之間任何時間開始上班都可以。我們是看了去年員工問卷的結果後做出這個決定的。新制度開始前，請在本週結束前和你的主管討論你想要的上班時間。"]],
      qs: [
        ["lmain", "What is the speaker mainly announcing?", ["A new work-hour policy", "A company merger", "A salary increase", "A new office location"], 0, "主要在宣布彈性工時。", "說話者主要在宣布什麼？", ["新的工時制度", "公司合併", "加薪", "新辦公室地點"], "our company will offer flexible working hours"],
        ["ldetail", "What led to the decision?", ["The results of a survey", "Complaints from customers", "A new government law", "Traffic problems"], 0, "看了去年員工問卷結果後決定的。", "是什麼促成了這個決定？", ["問卷調查的結果", "顧客的抱怨", "新的政府法規", "交通問題"], "We made this decision after reviewing the results of last year's employee survey."],
        ["ldetail", "What are the listeners asked to do this week?", ["Talk to their managers", "Complete a survey", "Choose a new office", "Attend a training session"], 0, "本週結束前和主管討論想要的上班時間。", "聽眾被要求本週做什麼？", ["和主管談", "填問卷", "選新辦公室", "參加訓練"], "please discuss your preferred schedule with your manager by the end of this week"]
      ] }
  );
})();
