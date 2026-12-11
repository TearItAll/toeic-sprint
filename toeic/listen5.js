/* 聽力練習擴充（2026.12 第二批）：Part 2 共 50 題、Part 3 共 8 組、Part 4 共 4 組。
   放在 bank6.js 後面載入，音檔編號接在前一批後面（p2-196 起、p34-63 起）。 */
(function () {
  const add2 = (q, opts, ans, expl, qz, oz) => { P2.push([q, opts, ans, expl]); ZH2.push([qz, oz]); };

  /* ---------- Part 2：Wh 問句 ---------- */
  add2("When is the quarterly report due?", ["By the end of next week.", "It's a quarterly meeting.", "Yes, it's due."], 0, "When 問期限。「By the end of next week.」直接給期限。「It's a quarterly meeting.」重複 quarterly。「Yes, it's due.」Wh 問句不能用 Yes 回答。", "季報什麼時候要交？", ["下週結束前。", "那是季度會議。", "對，到期了。"]);
  add2("Where can I buy a train ticket?", ["From the machine by the entrance.", "It leaves at noon.", "A round-trip ticket."], 0, "Where 問地點。「From the machine by the entrance.」說門口的售票機。「It leaves at noon.」答時間。「A round-trip ticket.」重複 ticket，講票種。", "我可以在哪裡買火車票？", ["入口旁邊的售票機。", "中午開車。", "一張來回票。"]);
  add2("Who's going to lead the workshop?", ["It hasn't been decided yet.", "It leads to the parking lot.", "In the main hall."], 0, "Who 問人。「It hasn't been decided yet.」說還沒決定，是間接回答。「It leads to the parking lot.」用 lead 的另一個意思（通往）當陷阱。「In the main hall.」答地點。", "誰要主持工作坊？", ["還沒決定。", "它通往停車場。", "在大廳。"]);
  add2("Why is the office so quiet today?", ["Most people are at the conference.", "Yes, it's very quiet.", "Quite a few."], 0, "Why 問原因。「Most people are at the conference.」說大家去開會了。「Yes, it's very quiet.」Wh 問句不能用 Yes 回答。「Quite a few.」用 quite 和 quiet 發音相近當陷阱。", "今天辦公室為什麼這麼安靜？", ["大部分的人去參加研討會了。", "對，很安靜。", "滿多的。"]);
  add2("How often do you check your e-mail?", ["Several times a day.", "I'll check it for you.", "On my phone."], 0, "How often 問頻率。「Several times a day.」直接回答。「I'll check it for you.」重複 check。「On my phone.」答方式。", "你多久查一次 e-mail？", ["一天好幾次。", "我幫你查。", "用手機。"]);
  add2("Which bus goes to the airport?", ["The number 12.", "It went well.", "About an hour."], 0, "Which 問哪一班。「The number 12.」直接回答。「It went well.」用 go 的過去式 went 當陷阱。「About an hour.」答時間長度。", "哪一班公車到機場？", ["12 號。", "進行得很順利。", "大約一小時。"]);
  add2("How much is the registration fee?", ["It's free for members.","Register at the front desk.","About two hours."], 0, "How much 問費用。「It's free for members.」說會員免費，回答了費用。「Register at the front desk.」用 register 和 registration 相近當陷阱，答的是在哪報名。「About two hours.」答時間長度。", "報名費多少？", ["會員免費。","在櫃檯報名。","大約兩小時。"]);
  add2("What time does the meeting start?", ["Right after lunch.", "In the meeting room.", "It's a long meeting."], 0, "What time 問時間。「Right after lunch.」說午餐後馬上開始。「In the meeting room.」重複 meeting，答地點。「It's a long meeting.」重複 meeting。", "會議幾點開始？", ["午餐後馬上開始。", "在會議室。", "那是一場很長的會議。"]);
  add2("Who should I give these documents to?", ["Leave them on Ms. Park's desk.", "I gave it a try.", "They're important documents."], 0, "Who 問交給誰。「Leave them on Ms. Park's desk.」說放在朴女士桌上，等於交給她。「I gave it a try.」用 give 的過去式 gave 當陷阱。「They're important documents.」重複 documents。", "這些文件我該交給誰？", ["放在朴女士桌上。", "我試過了。", "那些是重要文件。"]);
  add2("Where did you put the stapler?", ["It's in the top drawer.", "I put it off until Monday.", "Yes, I need one."], 0, "Where 問地點。「It's in the top drawer.」直接回答。「I put it off until Monday.」用 put off（延後）當陷阱。「Yes, I need one.」Wh 問句不能用 Yes 回答。", "你把釘書機放哪裡了？", ["在最上面的抽屜。", "我把它延到週一。", "對，我需要一個。"]);
  add2("Why did the train stop?", ["There's a problem with the signal.", "At the next station.", "I'll train the new staff."], 0, "Why 問原因。「There's a problem with the signal.」說號誌有問題。「At the next station.」答地點。「I'll train the new staff.」用 train 的另一個意思（訓練）當陷阱。", "火車為什麼停了？", ["號誌出了問題。", "在下一站。", "我會訓練新員工。"]);
  add2("How did you get to work today?", ["I took the subway.", "I work in sales.", "Since nine o'clock."], 0, "How 問方式。「I took the subway.」說搭地鐵。「I work in sales.」重複 work。「Since nine o'clock.」答時間。", "你今天怎麼來上班的？", ["我搭地鐵。", "我在業務部工作。", "從九點開始。"]);
  add2("When will the new menu be ready?", ["The chef is still testing recipes.", "A table for two.", "I'm ready now."], 0, "When 問時間。「The chef is still testing recipes.」說主廚還在試菜，是間接回答。「A table for two.」用餐廳聯想當陷阱。「I'm ready now.」重複 ready。", "新菜單什麼時候會好？", ["主廚還在試菜。", "兩人桌。", "我現在準備好了。"]);
  add2("What's the best way to get to the convention center?", ["Taking a taxi is fastest.", "It's the best one.", "At the convention."], 0, "問最好的交通方式。「Taking a taxi is fastest.」說搭計程車最快。「It's the best one.」重複 best。「At the convention.」重複 convention。", "去會議中心最好的方式是什麼？", ["搭計程車最快。", "那是最好的一個。", "在大會上。"]);
  add2("Whose turn is it to clean the kitchen?", ["I think it's Kevin's.", "Turn right at the corner.", "It's a clean kitchen."], 0, "Whose turn 問輪到誰。「I think it's Kevin's.」說應該是 Kevin。「Turn right at the corner.」重複 turn，意思是轉彎。「It's a clean kitchen.」重複 clean 和 kitchen。", "輪到誰打掃茶水間？", ["我想是 Kevin。", "在轉角右轉。", "那是很乾淨的廚房。"]);

  /* ---------- Part 2：Yes/No、否定、附加問句 ---------- */
  add2("Did you send the invitations?", ["Yes, this morning.", "I sent him to the store.", "A wedding invitation."], 0, "問寄了沒。「Yes, this morning.」說今天早上寄了。「I sent him to the store.」重複 send，意思不同。「A wedding invitation.」重複 invitation。", "你寄邀請函了嗎？", ["寄了，今天早上。", "我叫他去店裡。", "一張婚禮邀請函。"]);
  add2("Is there a pharmacy nearby?", ["There's one across the street.", "I'm near the window.", "Yes, it's a farm."], 0, "問附近有沒有藥局。「There's one across the street.」說對街就有。「I'm near the window.」用 near 和 nearby 相近當陷阱。「Yes, it's a farm.」用 farm 和 pharmacy 發音相近當陷阱。", "附近有藥局嗎？", ["對街就有一家。", "我在窗戶旁邊。", "對，那是一座農場。"]);
  add2("Have you met the new accountant?", ["Not yet, but I'll see her at lunch.", "I counted them twice.", "Yes, it's a new account."], 0, "問見過沒。「Not yet, but I'll see her at lunch.」說還沒，午餐會見到。「I counted them twice.」用 count 和 accountant 相近當陷阱。「Yes, it's a new account.」用 account 和 accountant 相近當陷阱。", "你見過新的會計師了嗎？", ["還沒，不過午餐會見到她。", "我數了兩次。", "對，那是新帳戶。"]);
  add2("Can you finish the report by Friday?", ["I'll do my best.", "Yes, it's finished.", "A report card."], 0, "問週五前能不能完成。「I'll do my best.」說會盡力，是自然回應。「Yes, it's finished.」時態不合，報告還沒做。「A report card.」重複 report。", "你週五前能完成報告嗎？", ["我會盡力。", "對，已經完成了。", "一張成績單。"]);
  add2("Isn't the cafeteria closed on Sundays?", ["Only during the winter.", "Yes, it's close by.", "I'd like some coffee."], 0, "否定問句問是不是週日不開。「Only during the winter.」說只有冬天週日不開。「Yes, it's close by.」用 close 的另一個意思（靠近）當陷阱。「I'd like some coffee.」用 cafeteria 聯想當陷阱。", "員工餐廳週日不是不開嗎？", ["只有冬天不開。", "對，就在附近。", "我想要一點咖啡。"]);
  add2("Didn't you order more paper?", ["It should arrive tomorrow.", "In alphabetical order.", "Yes, a newspaper."], 0, "否定問句問是不是訂了紙。「It should arrive tomorrow.」說明天會到，表示訂了。「In alphabetical order.」用 order 的另一個意思（順序）當陷阱。「Yes, a newspaper.」用 newspaper 和 paper 相近當陷阱。", "你不是訂了更多紙嗎？", ["應該明天會到。", "依照字母順序。", "對，一份報紙。"]);
  add2("You're coming to the team dinner, aren't you?", ["I wouldn't miss it.", "It was a great dinner.", "The team is winning."], 0, "附加問句問會不會來。「I wouldn't miss it.」表示一定會去。「It was a great dinner.」用過去式評論晚餐，時態不對。「The team is winning.」重複 team。", "你會來團隊聚餐吧？", ["我一定會去。", "那頓晚餐很棒。", "那支隊伍正在領先。"]);
  add2("The printer is working again, isn't it?", ["Yes, the technician fixed it.", "I work on the third floor.", "Print two copies."], 0, "附加問句問印表機好了沒。「Yes, the technician fixed it.」說技術人員修好了。「I work on the third floor.」重複 work。「Print two copies.」用 print 和 printer 聯想當陷阱。", "印表機又能用了，對吧？", ["對，技術人員修好了。", "我在三樓工作。", "印兩份。"]);
  add2("Are you taking the morning flight?", ["No, I'll leave in the afternoon.", "Take a seat, please.", "The flight attendant."], 0, "問搭不搭早班機。「No, I'll leave in the afternoon.」說下午才走。「Take a seat, please.」重複 take。「The flight attendant.」重複 flight。", "你要搭早上的班機嗎？", ["不，我下午才走。", "請坐。", "空服員。"]);
  add2("Has the client signed the contract yet?", ["She's reviewing it now.", "The sign is on the door.", "A two-year contract."], 0, "問簽了沒。「She's reviewing it now.」說客戶正在看，也就是還沒簽。「The sign is on the door.」用 sign 的另一個意思（標誌）當陷阱。「A two-year contract.」重複 contract。", "客戶簽合約了嗎？", ["她現在正在看。", "標誌在門上。", "兩年的合約。"]);
  add2("Will the store be open on the holiday?", ["Only until three o'clock.", "The holiday was relaxing.", "I'll open the window."], 0, "問假日有沒有開。「Only until three o'clock.」說只開到三點。「The holiday was relaxing.」重複 holiday，時態不對。「I'll open the window.」重複 open。", "假日店會開嗎？", ["只開到三點。", "那個假期很放鬆。", "我來開窗。"]);

  /* ---------- Part 2：選擇問句、請求、提議 ---------- */
  add2("Would you like to sit by the window or near the door?", ["By the window, please.", "Yes, I'd like to.", "The door is locked."], 0, "選擇問句。「By the window, please.」直接選了靠窗。「Yes, I'd like to.」選擇問句不能用 Yes 回答。「The door is locked.」重複 door。", "你想坐靠窗還是靠門？", ["請給我靠窗的。", "好，我想要。", "門鎖起來了。"]);
  add2("Should we meet in the morning or the afternoon?", ["I'm free all day.", "Yes, we should.", "Good morning."], 0, "選擇問句。「I'm free all day.」說整天都有空，兩個都可以。「Yes, we should.」選擇問句不能用 Yes 回答。「Good morning.」重複 morning。", "我們要早上還是下午見面？", ["我整天都有空。", "對，我們應該。", "早安。"]);
  add2("Do you want to pay by cash or credit card?", ["Card, please.", "Yes, I'd like to pay.", "A greeting card."], 0, "選擇問句。「Card, please.」直接選刷卡。「Yes, I'd like to pay.」選擇問句不能用 Yes 回答。「A greeting card.」用 card 的另一個意思（賀卡）當陷阱。", "你要付現還是刷卡？", ["刷卡，謝謝。", "對，我想付款。", "一張賀卡。"]);
  add2("Is the presentation on Tuesday or Wednesday?", ["It was moved to Friday.", "A great presentation.", "Yes, on Tuesday."], 0, "選擇問句。「It was moved to Friday.」兩個都不是，改到週五了。「A great presentation.」重複 presentation。「Yes, on Tuesday.」選擇問句不能用 Yes 回答。", "簡報是週二還是週三？", ["改到週五了。", "很棒的簡報。", "對，在週二。"]);
  add2("Could you help me carry these boxes?", ["Sure, where do they go?", "I carry a bag every day.", "There are ten boxes."], 0, "請求幫忙。「Sure, where do they go?」答應並問搬去哪。「I carry a bag every day.」重複 carry。「There are ten boxes.」重複 boxes，講數量。", "可以幫我搬這些箱子嗎？", ["當然，要搬去哪裡？", "我每天都背包包。", "有十個箱子。"]);
  add2("Why don't we order some pizza for lunch?", ["That sounds good to me.", "Because it's lunchtime.", "In alphabetical order."], 0, "Why don't we 是提議。「That sounds good to me.」表示贊成。「Because it's lunchtime.」把提議當成問原因。「In alphabetical order.」用 order 的另一個意思（順序）當陷阱。", "我們午餐何不訂披薩？", ["聽起來不錯。", "因為現在是午餐時間。", "依照字母順序。"]);
  add2("Would you mind opening the window?", ["Not at all.","I opened an account.","It's a large window."], 0, "Would you mind 是客氣的請求，回答「Not at all.」表示「不介意，好的」。「I opened an account.」重複 open。「It's a large window.」重複 window。", "你介意把窗戶打開嗎？", ["一點也不。","我開了一個帳戶。","那是一扇大窗戶。"]);
  add2("How about meeting at the café downtown?", ["That works for me.", "It's about the café.", "Down the stairs."], 0, "How about 是提議。「That works for me.」表示可以。「It's about the café.」重複 about。「Down the stairs.」用 down 和 downtown 聯想當陷阱。", "我們約在市中心的咖啡廳怎麼樣？", ["我可以。", "是關於那家咖啡廳。", "在樓梯下面。"]);
  add2("Can I borrow your laptop for a few minutes?", ["I'm using it right now, sorry.", "A few minutes ago.", "I bought it last year."], 0, "請求借東西。「I'm using it right now, sorry.」說正在用，婉拒。「A few minutes ago.」重複 a few minutes。「I bought it last year.」講購買時間，沒回應。", "可以借你的筆電幾分鐘嗎？", ["抱歉，我現在正在用。", "幾分鐘前。", "我去年買的。"]);
  add2("Would you like me to call a taxi for you?", ["Thanks, that would be great.", "I called her yesterday.", "The taxi stand."], 0, "提議幫忙。「Thanks, that would be great.」道謝並接受。「I called her yesterday.」重複 call。「The taxi stand.」重複 taxi。", "要我幫你叫計程車嗎？", ["謝謝，那太好了。", "我昨天打給她了。", "計程車招呼站。"]);
  add2("Let's review the budget before the meeting.", ["Good idea. I'll print a copy.", "The meeting room is booked.", "It's a big budget."], 0, "直述句提議。「Good idea. I'll print a copy.」贊成並準備資料。「The meeting room is booked.」重複 meeting。「It's a big budget.」重複 budget。", "會議前我們先看一下預算吧。", ["好主意，我去印一份。", "會議室被訂走了。", "那是很大的預算。"]);

  /* ---------- Part 2：直述句 ---------- */
  add2("I can't find my security badge.", ["Did you check your desk drawer?", "The security guard is new.", "I found a badge."], 0, "直述句說找不到識別證。「Did you check your desk drawer?」反問有沒有找抽屜，是在幫忙。「The security guard is new.」重複 security。「I found a badge.」用 found 和 find 相關當陷阱，意思不合。", "我找不到我的識別證。", ["你找過桌子的抽屜了嗎？", "那位警衛是新來的。", "我找到了一個徽章。"]);
  add2("The new software is very easy to use.", ["I agree, it saves a lot of time.", "We use it for software.", "Yes, it's a new soft drink."], 0, "直述句說軟體好用。「I agree, it saves a lot of time.」表示同意並補充，最自然。「We use it for software.」重複 software。「Yes, it's a new soft drink.」用 soft 和 software 相近當陷阱。", "新軟體很好用。", ["我同意，省了很多時間。", "我們用它來做軟體。", "對，那是新的汽水。"]);
  add2("The client wants to change the delivery date.", ["To which day?", "The delivery truck is here.", "I changed my clothes."], 0, "直述句說客戶要改交貨日。「To which day?」追問改到哪天，最自然。「The delivery truck is here.」重複 delivery。「I changed my clothes.」重複 change。", "客戶想改交貨日期。", ["改到哪一天？", "送貨卡車到了。", "我換了衣服。"]);
  add2("I think we need more chairs for the meeting.", ["I'll bring some from the next room.", "He's the chair of the meeting.", "We met last week."], 0, "直述句說椅子不夠。「I'll bring some from the next room.」說去隔壁拿，最自然。「He's the chair of the meeting.」用 chair 的另一個意思（主席）當陷阱。「We met last week.」用 met 和 meeting 相近當陷阱。", "我覺得會議需要更多椅子。", ["我去隔壁拿一些過來。", "他是會議主席。", "我們上週見過面。"]);
  add2("The parking lot is full again.", ["There's more space on the street.", "I'm full, thank you.", "It's a parking ticket."], 0, "直述句說停車場滿了。「There's more space on the street.」說路邊還有位子，最自然。「I'm full, thank you.」用 full 的另一個意思（吃飽）當陷阱。「It's a parking ticket.」重複 parking。", "停車場又滿了。", ["路邊還有位子。", "我吃飽了，謝謝。", "那是一張停車罰單。"]);
  add2("Our flight has been canceled.", ["Let's ask about the next one.", "It was a long flight.", "I canceled my subscription."], 0, "直述句說班機取消。「Let's ask about the next one.」提議問下一班，最自然。「It was a long flight.」重複 flight，時態不合。「I canceled my subscription.」重複 cancel。", "我們的班機取消了。", ["我們去問下一班吧。", "那是很長的飛行。", "我取消了訂閱。"]);
  add2("This room is too cold.", ["I'll turn up the heat.", "I have a cold.", "The room is booked."], 0, "直述句說房間太冷。「I'll turn up the heat.」說要調高暖氣，最自然。「I have a cold.」用 cold 的另一個意思（感冒）當陷阱。「The room is booked.」重複 room。", "這個房間太冷了。", ["我把暖氣調高。", "我感冒了。", "這個房間被訂走了。"]);
  add2("Mr. Tanaka is retiring next month.", ["We should plan a farewell party.", "He's tired today.", "Next month is busy."], 0, "直述句說田中先生要退休。「We should plan a farewell party.」提議辦歡送會，最自然。「He's tired today.」用 tired 和 retiring 發音相近當陷阱。「Next month is busy.」重複 next month。", "田中先生下個月要退休了。", ["我們應該辦個歡送會。", "他今天很累。", "下個月很忙。"]);

  /* ---------- Part 2：其他 How／What ---------- */
  add2("How was the conference in Berlin?", ["It was very informative.", "I'm going to Berlin.", "In a conference room."], 0, "How was 問感想。「It was very informative.」說收穫很多。「I'm going to Berlin.」重複 Berlin，時態不對。「In a conference room.」重複 conference。", "柏林的研討會怎麼樣？", ["收穫很多。", "我要去柏林。", "在會議室。"]);
  add2("What did you think of the training video?", ["It was a bit too long.","I think so too.","A video camera."], 0, "問看法。「It was a bit too long.」給出意見。「I think so too.」重複 think，是附和別人的用語。「A video camera.」重複 video。", "你覺得那支訓練影片怎麼樣？", ["有點太長了。","我也這麼認為。","一台攝影機。"]);
  add2("How long will you be on vacation?", ["Just one week.", "It's a long vacation.", "To Hawaii."], 0, "How long 問多久。「Just one week.」直接回答。「It's a long vacation.」重複 long 和 vacation。「To Hawaii.」答地點。", "你要休假多久？", ["只有一週。", "那是很長的假期。", "去夏威夷。"]);
  add2("How many people will attend the seminar?", ["About fifty, I think.", "At ten o'clock.", "It's a sales seminar."], 0, "How many 問人數。「About fifty, I think.」直接回答。「At ten o'clock.」答時間。「It's a sales seminar.」重複 seminar。", "研討會會有多少人參加？", ["我想大約五十人。", "十點。", "那是業務研討會。"]);
  add2("What's wrong with the copy machine?", ["It's out of toner.", "I made ten copies.", "That's the wrong way."], 0, "問影印機怎麼了。「It's out of toner.」說碳粉沒了。「I made ten copies.」重複 copy。「That's the wrong way.」重複 wrong。", "影印機怎麼了？", ["碳粉用完了。", "我印了十份。", "那是錯的方向。"]);
  add2("How do I sign up for the training?", ["Just fill out the online form.", "The sign is on the door.", "I trained for a marathon."], 0, "How 問方法。「Just fill out the online form.」說填線上表格就好。「The sign is on the door.」用 sign 的另一個意思（標誌）當陷阱。「I trained for a marathon.」用 train 和 training 相近當陷阱。", "我要怎麼報名訓練？", ["填線上表格就好。", "標誌在門上。", "我為馬拉松做了訓練。"]);
  add2("What kind of jobs are you looking for?", ["Something in marketing.", "I'm looking at the screen.", "Kind of busy."], 0, "What kind 問種類。「Something in marketing.」說想找行銷相關的。「I'm looking at the screen.」重複 look。「Kind of busy.」用 kind of（有點）當陷阱。", "你在找哪一類的工作？", ["行銷相關的。", "我在看螢幕。", "有點忙。"]);
  add2("Who's in charge of ordering supplies?", ["Talk to the office manager.", "The battery needs charging.", "We have enough supplies."], 0, "Who 問負責人。「Talk to the office manager.」說去找辦公室經理。「The battery needs charging.」用 charge 的另一個意思（充電）當陷阱。「We have enough supplies.」重複 supplies。", "誰負責訂用品？", ["去找辦公室經理。", "電池需要充電。", "我們的用品夠用。"]);

  /* ---------- Part 3／4 ---------- */
  P34.push(
    { part: 3, title: "Conversation · Delayed suitcase", lines: [
      ["W", "Excuse me, my suitcase didn't come out on the baggage belt. I was on the flight from Singapore.", "不好意思，我的行李箱沒有出現在行李轉盤上。我搭的是從新加坡來的班機。"],
      ["M", "I'm sorry about that. Could I see your baggage claim tag? I'll check our system.", "很抱歉。可以看一下您的行李提領單嗎？我查一下系統。"],
      ["W", "Here it is. I have an important meeting tomorrow morning, and my suit is in that bag.", "在這裡。我明天早上有個重要會議，西裝就在那個行李箱裡。"],
      ["M", "It looks like your bag was put on a later flight. It'll arrive tonight, and we can deliver it to your hotel by ten P.M.", "看起來您的行李被放上了後一班飛機。它今晚會到，我們可以在晚上十點前送到您的飯店。"]],
      qs: [
        ["lmain", "What is the woman's problem?", ["Her bag did not arrive.", "She missed her flight.", "Her hotel is fully booked.", "She lost her passport."], 0, "她的行李箱沒有出現在轉盤上。", "女士遇到什麼問題？", ["她的行李沒到。", "她錯過班機。", "她的飯店客滿。", "她弄丟護照。"], "my suitcase didn't come out on the baggage belt"],
        ["linfer", "Why is the woman worried?", ["She needs clothes for a meeting.", "She has to catch another flight.", "Her bag contains a laptop.", "She cannot find her hotel."], 0, "她明天早上有重要會議，西裝在行李箱裡。", "女士為什麼擔心？", ["她開會需要衣服。", "她要趕另一班飛機。", "她的行李裡有筆電。", "她找不到飯店。"], "I have an important meeting tomorrow morning, and my suit is in that bag."],
        ["ldetail", "What does the man say will happen?", ["The bag will be delivered tonight.", "The woman will get a refund.", "The bag will be sent tomorrow.", "The woman must return later."], 0, "行李今晚會到，十點前送到飯店。", "男士說會發生什麼事？", ["行李今晚會送到。", "女士會拿到退款。", "行李明天才會寄出。", "女士必須晚點再回來。"], "we can deliver it to your hotel by ten P.M."]
      ] },
    { part: 3, title: "Conversation · Replacing the printer", lines: [
      ["M", "Hi, Sandra. Our office printer broke again this morning. I think it's time to buy a new one.", "嗨，Sandra。辦公室的印表機今天早上又壞了。我想該買台新的了。"],
      ["W", "I agree. It's been repaired three times this year. Do you have a model in mind?", "我同意。今年已經修三次了。你有看中哪一款嗎？"],
      ["M", "Yes, the TechPrint 500. It prints in color and can scan documents, too. It's on sale this week for four hundred dollars.", "有，TechPrint 500。它可以彩色列印，也能掃描文件。這週特價四百美元。"],
      ["W", "That sounds good. Send me the details, and I'll ask the finance department to approve the purchase today.", "聽起來不錯。把資料寄給我，我今天就請財務部核准這筆採購。"]],
      qs: [
        ["lmain", "What are the speakers mainly discussing?", ["Buying a new printer", "Hiring a technician", "Moving to a new office", "Printing a report"], 0, "印表機一直壞，他們在討論買新的。", "說話者主要在討論什麼？", ["買新的印表機", "雇用技術人員", "搬到新辦公室", "印報告"], "I think it's time to buy a new one."],
        ["ldetail", "What is mentioned about the TechPrint 500?", ["It can scan documents.", "It is very small.", "It prints only in black and white.", "It is no longer sold."], 0, "它能彩色列印，也能掃描。", "關於 TechPrint 500，提到了什麼？", ["可以掃描文件。", "非常小。", "只能黑白列印。", "已經停售。"], "can scan documents, too"],
        ["ldetail", "What will the woman do today?", ["Ask for approval of a purchase", "Repair the old printer", "Visit an electronics store", "Call the manufacturer"], 0, "她會請財務部核准採購。", "女士今天會做什麼？", ["申請核准採購", "修舊印表機", "去電器行", "打給製造商"], "I'll ask the finance department to approve the purchase today"]
      ] },
    { part: 3, title: "Conversation · Team lunch order", lines: [
      ["W", "Paul, I'm ordering lunch for the training session tomorrow. How many people are coming?", "Paul，我在幫明天的訓練課程訂午餐。會有幾個人來？"],
      ["M", "Fifteen signed up, but two people just canceled this morning.", "有十五個人報名，不過今天早上有兩個人取消了。"],
      ["W", "OK, so thirteen. Does anyone have special food requirements?", "好，那就是十三個人。有人有特殊飲食需求嗎？"],
      ["M", "Yes, three people are vegetarian. I'll e-mail you their names so you can label their meals.", "有，三個人吃素。我把他們的名字寄給你，你可以在餐盒上標示。"]],
      qs: [
        ["ldetail", "What is the woman preparing for?", ["A training session", "A client visit", "A holiday party", "A job interview"], 0, "她在幫明天的訓練課程訂午餐。", "女士在為什麼做準備？", ["訓練課程", "客戶來訪", "節慶派對", "工作面試"], "I'm ordering lunch for the training session tomorrow."],
        ["ldetail", "How many people will attend?", ["Thirteen", "Fifteen", "Three", "Two"], 0, "十五人報名，兩人取消，剩十三人。", "會有幾個人參加？", ["十三人", "十五人", "三人", "兩人"], "OK, so thirteen."],
        ["ldetail", "What will the man send the woman?", ["A list of names", "A menu", "A receipt", "A training schedule"], 0, "他會把吃素的人的名字寄給她。", "男士會寄什麼給女士？", ["名單", "菜單", "收據", "訓練課表"], "I'll e-mail you their names"]
      ] },
    { part: 3, title: "Conversation · Apartment viewing", lines: [
      ["M", "Hello, I'm calling about the two-bedroom apartment on Oak Street. Is it still available?", "你好，我想問 Oak 街那間兩房的公寓還有在租嗎？"],
      ["W", "Yes, it is. It's on the fifth floor and has a great view of the park. The rent is fifteen hundred dollars a month.", "還有。它在五樓，可以看到公園的好景色。月租一千五百美元。"],
      ["M", "That sounds nice. Does the building have an elevator? I have a lot of furniture to move.", "聽起來不錯。大樓有電梯嗎？我有很多家具要搬。"],
      ["W", "It does. Would you like to see the apartment this Saturday morning?", "有的。您這週六早上想來看房嗎？"]],
      qs: [
        ["lmain", "Why is the man calling?", ["To ask about an apartment", "To report a problem", "To pay his rent", "To hire movers"], 0, "他打來問公寓還有沒有在租。", "男士為什麼打電話？", ["詢問公寓", "回報問題", "繳房租", "請搬家公司"], "I'm calling about the two-bedroom apartment on Oak Street."],
        ["ldetail", "What does the woman say about the apartment?", ["It has a view of a park.", "It is on the first floor.", "It has three bedrooms.", "It was recently painted."], 0, "她說可以看到公園的好景色。", "女士怎麼形容這間公寓？", ["可以看到公園。", "在一樓。", "有三間臥室。", "最近剛粉刷。"], "has a great view of the park"],
        ["linfer", "Why does the man ask about an elevator?", ["He has many things to move.", "He has trouble walking.", "He works on a high floor.", "He wants to live on the top floor."], 0, "他說有很多家具要搬。", "男士為什麼問有沒有電梯？", ["他有很多東西要搬。", "他行動不便。", "他在高樓層工作。", "他想住頂樓。"], "I have a lot of furniture to move."]
      ] },
    { part: 3, title: "Conversation · Missing survey results", lines: [
      ["W", "Mark, have you finished the market research report? Mr. Lee wants it by three o'clock.", "Mark，市場調查報告做完了嗎？李先生要在三點前拿到。"],
      ["M", "Not yet. I'm still waiting for the survey results from the sales team.", "還沒。我還在等業務部的問卷結果。"],
      ["W", "I saw Jenny from sales in the elevator. She said the results were sent to everyone an hour ago.", "我剛在電梯遇到業務部的 Jenny，她說一小時前已經寄給大家了。"],
      ["M", "Oh, they must be in my other inbox. Thanks. I'll check right now and finish the report this afternoon.", "喔，那一定是在我的另一個收件匣。謝謝。我現在就去看，下午把報告完成。"]],
      qs: [
        ["ldetail", "What is the man working on?", ["A research report", "A sales presentation", "A survey design", "A budget plan"], 0, "他在做市場調查報告。", "男士在做什麼？", ["調查報告", "業務簡報", "設計問卷", "預算計畫"], "have you finished the market research report?"],
        ["ldetail", "Why hasn't the man finished?", ["He was waiting for some results.", "He was out of the office.", "His computer broke.", "He was given the wrong data."], 0, "他在等業務部的問卷結果。", "男士為什麼還沒做完？", ["他在等一些結果。", "他不在辦公室。", "他的電腦壞了。", "他拿到錯的資料。"], "I'm still waiting for the survey results from the sales team."],
        ["linfer", "What does the woman imply?", ["The man already has the information.", "The deadline has changed.", "Jenny will finish the report.", "The survey was canceled."], 0, "她說結果一小時前已寄給大家，暗示他其實已經收到了。", "女士暗示什麼？", ["男士其實已經有資料了。", "期限改了。", "Jenny 會完成報告。", "問卷取消了。"], "She said the results were sent to everyone an hour ago."]
      ] },
    { part: 3, title: "Conversation · Sea-view room", lines: [
      ["M", "Good afternoon, Harbor Hotel. How can I help you?", "午安，這裡是 Harbor 飯店。有什麼能為您服務的嗎？"],
      ["W", "Hi, I'd like to book a room for three nights, from May 10. Do you have anything with a sea view?", "你好，我想訂三晚，從 5 月 10 日開始。有看得到海景的房間嗎？"],
      ["M", "Let me check. Yes, we have a sea-view room for one hundred and eighty dollars a night, including breakfast.", "我查一下。有的，海景房一晚一百八十美元，含早餐。"],
      ["W", "Great. I'll take it. Also, is there a shuttle from the airport? My flight arrives at nine P.M.", "太好了，就訂這間。另外，有機場接駁車嗎？我的班機晚上九點到。"],
      ["M", "Yes, it runs every thirty minutes until midnight, so you'll have no problem.", "有，每三十分鐘一班，開到半夜，所以沒問題。"]],
      qs: [
        ["ldetail", "What kind of room does the woman want?", ["A room with a sea view", "A room near the elevator", "A room with two beds", "A room on a low floor"], 0, "她問有沒有看得到海景的房間。", "女士想要哪種房間？", ["海景房", "靠近電梯的房間", "兩張床的房間", "低樓層的房間"], "Do you have anything with a sea view?"],
        ["ldetail", "What is included in the room price?", ["Breakfast", "Parking", "Dinner", "Airport transfer"], 0, "房價含早餐。", "房價包含什麼？", ["早餐", "停車", "晚餐", "機場接送"], "including breakfast"],
        ["linfer", "What does the man imply about the shuttle?", ["The woman can use it when she arrives.", "It must be booked in advance.", "It costs extra at night.", "It stops running at nine."], 0, "接駁車開到半夜，她九點到沒問題。", "關於接駁車，男士暗示什麼？", ["女士抵達時可以搭。", "必須事先預約。", "晚上要另外收費。", "九點就停駛。"], "it runs every thirty minutes until midnight"]
      ] },
    { part: 3, title: "Conversation · New employee desk", lines: [
      ["W", "Hi, Tom. Our new designer, Leo, starts on Monday. Is his desk ready?", "嗨，Tom。我們的新設計師 Leo 週一就要來上班了。他的座位準備好了嗎？"],
      ["M", "Almost. The desk and chair are set up, but the computer hasn't arrived yet.", "差不多了。桌椅都放好了，但電腦還沒到。"],
      ["M2", "I just checked with the supplier. The computer will be delivered Friday afternoon.", "我剛問過廠商，電腦週五下午會送到。"],
      ["W", "Good. Tom, can you install the design software on Friday so it's ready for Monday?", "很好。Tom，你週五可以把設計軟體裝好，讓它週一就能用嗎？"]],
      qs: [
        ["lmain", "What are the speakers preparing for?", ["A new employee's first day", "An office move", "A software training", "A client meeting"], 0, "新設計師週一要上班，他們在準備座位。", "說話者在為什麼做準備？", ["新員工第一天上班", "辦公室搬遷", "軟體訓練", "客戶會議"], "Our new designer, Leo, starts on Monday."],
        ["ldetail", "What has not arrived yet?", ["A computer", "A desk", "A chair", "Some software"], 0, "桌椅好了，電腦還沒到。", "什麼還沒到？", ["電腦", "桌子", "椅子", "軟體"], "the computer hasn't arrived yet"],
        ["ldetail", "What is Tom asked to do?", ["Install some software", "Call the supplier", "Train Leo", "Order a desk"], 0, "女士請 Tom 週五把設計軟體裝好。", "Tom 被要求做什麼？", ["安裝軟體", "打給廠商", "訓練 Leo", "訂桌子"], "can you install the design software on Friday"]
      ] },
    { part: 3, title: "Conversation · Car rental", lines: [
      ["M", "Hi, I reserved a compact car for three days. The name is David Chen.", "你好，我預約了三天的小型車。名字是 David Chen。"],
      ["W", "Welcome, Mr. Chen. Unfortunately, we don't have any compact cars left today, but I can give you a larger car for the same price.", "陳先生您好。很抱歉，今天小型車都租完了，不過我可以用同樣的價格給您一台大一點的車。"],
      ["M", "That's fine. Will it cost more for gas, though?", "沒問題。不過油錢會比較貴嗎？"],
      ["W", "A little, but I'll include a full tank for free. Just return it with any amount of gas.", "會多一點，不過我免費幫您加滿油，還車時剩多少油都可以。"]],
      qs: [
        ["lmain", "Where most likely are the speakers?", ["At a car rental counter", "At a gas station", "At a car factory", "At a parking garage"], 0, "男士預約了租車，女士在處理。", "說話者最可能在哪裡？", ["租車櫃檯", "加油站", "汽車工廠", "停車場"], "I reserved a compact car for three days."],
        ["ldetail", "What problem does the woman mention?", ["The reserved type of car is unavailable.", "The man's reservation was canceled.", "The price has increased.", "The car needs repairs."], 0, "小型車今天都租完了。", "女士提到什麼問題？", ["預約的車型沒有了。", "男士的預約被取消了。", "價格漲了。", "車子需要維修。"], "we don't have any compact cars left today"],
        ["ldetail", "What does the woman offer?", ["A free tank of gas", "A discount on the next rental", "A free GPS", "An extra day"], 0, "她說免費幫他加滿油。", "女士提供什麼？", ["免費加滿油", "下次租車折扣", "免費導航", "多一天"], "I'll include a full tank for free"]
      ] },
    { part: 4, title: "Talk · Flight delay", lines: [
      ["N", "Attention, passengers on Sky Air flight 302 to Tokyo. Because of strong winds, this flight has been delayed by approximately two hours. The new departure time is 4:30 P.M. Passengers can collect a meal voucher at the customer service desk near Gate 12. We will announce boarding as soon as possible. We apologize for the delay and thank you for your patience.", "搭乘天空航空 302 班機飛往東京的旅客請注意。因為強風，本班機延誤大約兩小時，新的起飛時間是下午 4:30。旅客可以到 12 號登機門附近的客服櫃檯領取餐券。我們會盡快廣播登機。延誤之處敬請見諒，感謝您的耐心。"]],
      qs: [
        ["ldetail", "Why has the flight been delayed?", ["Because of the weather", "Because of a mechanical problem", "Because of a crew shortage", "Because of a security check"], 0, "因為強風延誤。", "班機為什麼延誤？", ["因為天氣", "因為機械問題", "因為機組人員不足", "因為安全檢查"], "Because of strong winds"],
        ["ldetail", "What can passengers receive?", ["A meal voucher", "A free upgrade", "A hotel room", "A refund"], 0, "可以到客服櫃檯領餐券。", "旅客可以領到什麼？", ["餐券", "免費升等", "飯店房間", "退款"], "Passengers can collect a meal voucher"],
        ["ldetail", "Where is the customer service desk?", ["Near Gate 12", "Near the entrance", "At the check-in area", "Next to the baggage claim"], 0, "在 12 號登機門附近。", "客服櫃檯在哪裡？", ["12 號登機門附近", "入口附近", "報到區", "行李提領處旁"], "the customer service desk near Gate 12"]
      ] },
    { part: 4, title: "Talk · Bookstore radio advertisement", lines: [
      ["N", "Are you looking for the perfect holiday gift? Visit Page Turner Books this weekend for our biggest sale of the year. All cookbooks and travel guides are thirty percent off, and children's books are buy two, get one free. Members of our reading club will also receive a free canvas bag with any purchase. Page Turner Books is located on Fifth Street, next to City Hall. We're open from nine A.M. to nine P.M. on Saturday and Sunday.", "在找完美的節日禮物嗎？這個週末來 Page Turner 書店，參加我們一年中最大的特賣。所有食譜和旅遊指南打七折，童書買二送一。讀書會會員購買任何商品，還會獲得一個免費的帆布袋。Page Turner 書店位在第五街，市政廳旁邊。週六和週日營業時間是早上九點到晚上九點。"]],
      qs: [
        ["lmain", "What is being advertised?", ["A sale at a bookstore", "A new library", "A reading club meeting", "A travel agency"], 0, "廣告在宣傳書店週末特賣。", "這則廣告在宣傳什麼？", ["書店特賣", "新圖書館", "讀書會聚會", "旅行社"], "Visit Page Turner Books this weekend for our biggest sale of the year."],
        ["ldetail", "What discount is offered on travel guides?", ["Thirty percent off", "Buy two, get one free", "Half price", "Ten percent off"], 0, "食譜和旅遊指南打七折。", "旅遊指南有什麼折扣？", ["打七折", "買二送一", "半價", "打九折"], "All cookbooks and travel guides are thirty percent off"],
        ["ldetail", "Who will receive a free bag?", ["Reading club members", "The first fifty customers", "Customers who buy children's books", "Everyone who visits"], 0, "讀書會會員購買任何商品可得帆布袋。", "誰會拿到免費袋子？", ["讀書會會員", "前五十位顧客", "買童書的顧客", "每位來店的人"], "Members of our reading club will also receive a free canvas bag"]
      ] },
    { part: 4, title: "Talk · Voicemail about an order", lines: [
      ["N", "Hello, Ms. Garcia. This is Ryan from Home Comfort Furniture. I'm calling about the sofa you ordered last week. The color you chose is currently out of stock, and the next shipment won't arrive until the end of next month. However, we have the same sofa in dark blue, which we can deliver this Friday. Please call me back at 555-0123 and let me know which option you prefer.", "Garcia 女士您好，我是 Home Comfort 家具的 Ryan。打來是關於您上週訂的沙發。您選的顏色目前缺貨，下一批要到下個月底才會到。不過我們有同款深藍色的，這週五就能送貨。請回電 555-0123，告訴我您想選哪一個方案。"]],
      qs: [
        ["lmain", "Why is the speaker calling?", ["To explain a problem with an order", "To confirm a payment", "To advertise a sale", "To schedule a repair"], 0, "打來說明她訂的沙發顏色缺貨。", "說話者為什麼打電話？", ["說明訂單問題", "確認付款", "宣傳特價", "安排維修"], "I'm calling about the sofa you ordered last week."],
        ["ldetail", "What is the problem?", ["A color is not available.", "A delivery was damaged.", "A price was wrong.", "An item was discontinued."], 0, "她選的顏色缺貨。", "問題是什麼？", ["某個顏色缺貨。", "送來的貨壞了。", "價格錯了。", "商品停產。"], "The color you chose is currently out of stock"],
        ["ldetail", "What is Ms. Garcia asked to do?", ["Call back with her choice", "Visit the store", "Pay a deposit", "Cancel the order"], 0, "請她回電告知選哪個方案。", "Garcia 女士被要求做什麼？", ["回電告知選擇", "到店裡", "付訂金", "取消訂單"], "Please call me back at 555-0123 and let me know which option you prefer."]
      ] },
    { part: 4, title: "Talk · Staff meeting announcement", lines: [
      ["N", "Good morning, everyone. Before we start, I have an announcement. Our office will move to the new building on Green Avenue next month. The new office has more meeting rooms and a larger kitchen. Moving boxes will be delivered to each department next Monday. Please pack your personal items by Thursday the twentieth. The IT team will move all computers over the weekend, so everything will be ready when we arrive on Monday morning.", "大家早安。開始之前我要宣布一件事。我們辦公室下個月要搬到 Green 大道的新大樓。新辦公室有更多會議室和更大的茶水間。搬家紙箱下週一會送到各部門。請在二十號週四前把個人物品打包好。IT 團隊會在週末搬所有電腦，所以我們週一早上到的時候一切都會準備好。"]],
      qs: [
        ["lmain", "What is the main topic of the announcement?", ["An office move", "A new product", "A staff party", "A change in work hours"], 0, "宣布下個月要搬辦公室。", "這則宣布的主題是什麼？", ["搬辦公室", "新產品", "員工派對", "工作時間改變"], "Our office will move to the new building on Green Avenue next month."],
        ["ldetail", "What will be delivered next Monday?", ["Moving boxes", "New computers", "Office furniture", "Name tags"], 0, "搬家紙箱下週一送到。", "下週一會送來什麼？", ["搬家紙箱", "新電腦", "辦公家具", "名牌"], "Moving boxes will be delivered to each department next Monday."],
        ["ldetail", "Who will move the computers?", ["The IT team", "A moving company", "Each employee", "The building manager"], 0, "IT 團隊週末會搬所有電腦。", "誰會搬電腦？", ["IT 團隊", "搬家公司", "每位員工", "大樓管理員"], "The IT team will move all computers over the weekend"]
      ] }
  );
})();
