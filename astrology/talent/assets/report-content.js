const workshopUrl = 'https://gina-astrology-live-1226.yyg000flow.chatgpt.site/#signup';
const talents = [
  ['讓人記住你的特色', '你有自己的說話方式和看法。大家容易記住你怎麼講、怎麼做。'],
  ['靠一項本事賺錢', '你對錢和時間很敏感。把一項實用的技能練熟，就多一個加薪或接案的理由。'],
  ['把難懂的事講簡單', '你會聽出別人哪裡沒聽懂，也知道怎麼換個說法。'],
  ['讓人住得舒服、心裡安心', '你知道怎麼讓一個地方更像家，也容易發現誰需要被照顧。'],
  ['把點子變成好玩的事', '你會炒熱氣氛，也能把腦中的點子做成活動、遊戲或作品。'],
  ['把一件事越做越好', '像每天煮拉麵的師傅，你會發現哪個小地方能再改好一點。'],
  ['跟一個人好好談合作', '你擅長聽出對方想要什麼，也會把要做的事和價格談清楚。'],
  ['把大家手上的資源湊起來', '你看得出誰有人手、誰有場地、誰有錢，也能把大家找來做同一件事。'],
  ['把懂得很深的事教出去', '你喜歡把一件事弄懂，也會去看不同地方的人怎麼做。'],
  ['帶大家把事情做好', '你看得出下一步要做什麼，也知道誰適合負責哪一部分。'],
  ['把同好找來一起做事', '你分享一件在意的事時，原本不認識的人也可能因此聚在一起。'],
  ['把感覺變成作品', '你容易感覺到別人的心情，也能把說不出口的感受畫出來、寫下來或做成音樂。']
];

const venusMoney = [
  ['靠自己的風格接案', '別人容易記住你的說法和觀點。短片、直播或講座能讓人先認識你，再來找你合作。'],
  ['把技能做成付費服務', '挑一件你原本就做得好的事，像是剪片或整理收支。說清楚客人會拿到什麼，再替這項服務定價。'],
  ['靠把事情講懂來賺錢', '別人卡住時，你能換個說法讓他聽懂。可以把常被問的問題做成家教、小課或教學短片。'],
  ['靠讓人安心的服務賺錢', '你容易發現什麼會讓人放鬆。這份本事能用在居家布置、住宿服務，也能帶進小班課，讓來學的人敢問問題。'],
  ['把有趣的點子做成付費體驗', '你會讓大家想參與。適合把點子做成主題活動、直播或遊戲式小課。'],
  ['靠好品質累積回頭客', '你會把細節做穩。適合做能固定預訂的服務，或幫店家整理容易出錯的流程。'],
  ['先聊懂需求，再把它談成合作', '你擅長在一對一聊天裡聽出對方卡在哪裡。適合做顧問、教學或客戶服務，講清楚能幫到哪裡再報價。'],
  ['靠把人和資源找在一起收費', '你會看出誰有場地、誰有人手、誰有經驗。適合幫活動找夥伴、贊助或替團隊配對資源。'],
  ['把你懂很深的事做成一堂課', '你的知識能替別人省下找資料的時間。可以做專題小課、入門指南或研究報告。'],
  ['靠把專案帶到完成賺錢', '你會安排人和時間。可以接活動統籌、課程上架或小團隊營運。'],
  ['靠經營同好帶來收入', '你會把有共同興趣的人聚起來。適合做付費讀書會、共學社群或電子報。'],
  ['把說不出口的感受做成作品', '你容易察覺別人還說不清楚的感覺。可以把它做成插畫、放鬆音檔或書寫練習。']
];

const wealthHeadings = [
  ['讓人記得你的特色', '把常被問的事做成固定服務'],
  ['讓客人看懂你的本事', '留下最划算的服務'],
  ['從分享和教學認識客人', '把常見問題做成小課'],
  ['從居家或照顧服務接案', '把場地和準備時間算進價格'],
  ['靠作品和活動吸引客人', '把受歡迎的活動做成固定場次'],
  ['讓舊客人幫你介紹新客人', '把服務做順，少花時間補救'],
  ['先聊需求，找出誰可能付錢請你幫忙', '合作前談清楚做什麼、收多少'],
  ['找人一起接案', '先算成本，再談怎麼分錢'],
  ['把研究過的東西講給更多人聽', '把知識做成能收費的課或指南'],
  ['用做過的成果爭取機會', '責任變多時，把報酬談清楚'],
  ['從同好圈找到新客人', '把大家願意回來的內容做成服務'],
  ['讓願意買單的人看見你的作品', '定價時把創作時間算進去']
];
const careerProfiles = [
  ['品牌內容企劃、講師、直播主持', '品牌行銷團隊或線上教育公司', '認領一個你熟的主題，讓面試官看到你怎麼把觀點做成影片或講座。'],
  ['電商營運、採購助理、業務支援', '電商、零售或需要算成本和收入的營運團隊', '把你做過的預算、報價、庫存或業績表整理成案例，說明你怎麼省下成本或提高收入。'],
  ['教學助理、課程內容編輯、產品教育專員', '教學平台、知識內容團隊或需要教客人使用產品的公司', '做一份三分鐘教學，讓人看見你能把一件難懂的事講到對方會用。'],
  ['空間企劃、住宿營運、居家品牌商品企劃', '居家品牌、住宿業或生活服務公司', '整理一個你改善空間或服務的案例，說清楚你發現什麼需求、怎麼讓人用得更舒服。'],
  ['活動企劃、影音內容企劃、體驗課程設計', '教育品牌、媒體製作或活動團隊', '準備一份活動或短片企劃，讓人看見你怎麼抓住注意力、安排流程。'],
  ['營運專員、品質管理助理、流程改善專員', '電商、門市或有固定服務流程的公司', '挑一件你做得又快又穩的工作，寫出原本怎麼做、你改了哪一步。'],
  ['客戶成功專員、顧問型業務、客戶經理', '軟體、教育服務或以長期客戶為主的公司', '準備一個你從聽懂需求到談清合作的案例，說出對方的問題和你怎麼處理。'],
  ['合作開發專員、募資企劃、專案協調', '公益基金會、創業團隊或需要對接多方夥伴的公司', '整理一個你把人手、預算和時程湊在一起的案子，說明各方最後怎麼合作。'],
  ['研究助理、專業內容編輯、企業培訓企劃', '研究機構、產業媒體、企業培訓或跨國團隊', '把你懂得深的主題做成一篇簡報或一堂短課，讓外行人也能看懂你研究出了什麼。'],
  ['專案管理師、營運企劃、團隊主管', '有清楚分工與決策權的專案或營運團隊', '用一個你曾經帶過的專案，說清楚你負責哪些決定、怎麼分工、最後做到什麼。'],
  ['社群企劃、會員營運、社群活動專員', '內容品牌、會員平台或非營利組織', '拿一個你曾經把人聚在一起的例子，說清楚他們為什麼來、後來又為什麼願意留下。'],
  ['圖文編輯、品牌插畫師、音訊內容製作', '出版、內容工作室或身心靈品牌', '選幾件能看出共同風格的作品，說明你想讓讀者或聽眾感受到什麼。']
];

const courseCareer = {
  jobs: '線上課程企劃、教學內容編輯、企業培訓企劃',
  transfer: '先找教育科技、知識型品牌或企業培訓團隊。想當講師，可以先從助教或課程企劃進去，再逐步接教學。',
  example: '拿一個你熟的題目，做一支三分鐘教學影片，加一頁課程大綱。讓人看到你怎麼把難題講懂，又怎麼把它變成好玩的練習。'
};
const workshopInvitation = {
  label: '想做斜槓，卻不知道選什麼？想做命理，又不知道怎麼開始？',
  text: '上面的報告已經告訴你有哪些天賦。接下來，你可能想知道的是：這些本事，哪一項能變成我願意做、也有人需要的工作？12/26，Gina 老師會在這場線上占星工作坊，用星盤案例帶你把這個問題想清楚。',
  outcomes: [
    ['想做斜槓，還沒選好方向', '看懂同一項天賦怎麼用在教學、接案或做內容，再用你目前的時間和經驗，挑一個能先試的方向。'],
    ['想做命理，還不知道怎麼入門', '看 Gina 老師示範一次解盤，了解初學可以先練什麼，以及怎麼把看懂星盤，變成能幫別人釐清一個問題的能力。']
  ]
};
function renderWorkshopInvitation(container) {
  const title = document.createElement('h2');
  title.textContent = workshopInvitation.label;
  const intro = document.createElement('p');
  intro.textContent = workshopInvitation.text;
  const list = document.createElement('ul');
  for (const [heading, answer] of workshopInvitation.outcomes) {
    const item = document.createElement('li');
    const emphasis = document.createElement('strong');
    emphasis.textContent = heading;
    item.append(emphasis, document.createElement('br'), answer);
    list.append(item);
  }
  const strip = document.createElement('div');
  strip.className = 'workshop-strip';
  const info = document.createElement('p');
  const date = document.createElement('time');
  date.dateTime = '2026-12-26';
  date.textContent = '12/26（六）';
  info.append(date, document.createElement('br'), 'Gina 老師｜線上占星工作坊');
  const button = document.createElement('a');
  button.className = 'button workshop-register';
  button.href = workshopUrl;
  button.textContent = '點我報名';
  strip.append(info, button);
  container.classList.add('workshop-invitation');
  container.replaceChildren(title, intro, list, strip);
}
const jupiterThemes = [
  ['靠你的特色吸引客人。容易被記住的，是你講事情的方式和你的作品。', '把大家最常來找你做的事整理成固定服務，讓客人知道可以怎麼找你。'],
  ['錢的重點在你已經做得好的技能。客人越看得懂你能幫什麼，越容易開口談價錢。', '比較每種工作花多少時間、最後剩多少錢。收入可以從比較划算的服務長出來。'],
  ['機會容易從聊天、分享和教學出現。別人聽懂你的說法，才知道可以請你幫忙。', '重複出現的問題適合做成小課、講義或教學服務，讓一份內容可以賣好幾次。'],
  ['家、居住空間和照顧人的工作更容易被看見，像是居家收納或在家接案。', '錢的重點在場地、工具和準備時間。成本算清楚，在家做的服務也能有自己的價格。'],
  ['創作、表演和活動是亮點。容易有人因為喜歡現場氣氛，來問下一場在哪裡。', '有回頭客的作品或活動，更適合做成固定場次或一套可以一直賣的小課。'],
  ['你的手藝和服務容易被客人注意到。常常是用過的人，幫你介紹下一位客人。', '同樣一件事做得更快、更穩，就能少花時間補救，也比較能把賺到的錢留下來。'],
  ['有些客人需要先跟你聊過，才知道你能幫什麼。像是他想換工作卻不知道該投哪裡，你幫他理出方向，他就比較知道為什麼值得付錢找你。', '接案前先說好這個價格包含什麼。比如一次諮詢加一份摘要，後續要再聊一小時就另外報價，免得做了更多卻收一樣的錢。'],
  ['合作是機會。別人帶來場地、人手或點子，你擅長把它們湊在一起。', '合作能留下多少錢，要看誰付成本、誰做哪些事、收到的錢怎麼分。'],
  ['你的專長有機會被更多人看見，尤其是進修學到的事、海外經驗或懂得很深的題目。', '把懂得很深的東西寫成指南，或做成一堂有清楚答案的課，別人更容易知道為什麼要付錢。'],
  ['比較容易因為帶人或做出成果被看見。你可以站到前面，讓人知道這件事是你帶成的。', '工作的重點是分工和報酬。負責的事變多時，報價或待遇也要談清楚。'],
  ['新客人有機會從社群和同好圈來。有人因為認同你的想法，願意把你介紹出去。', '常常回來的人最值得留意。他們在意什麼，就可能長成固定活動、付費社群或電子報。'],
  ['別人可能被你的作品打動，尤其是插畫、故事、音樂或能陪人放鬆的內容。', '作品可以有清楚的價格，也要把創作和休息的時間算進去，才知道自己能接多少。']
];
const moneyExamples = [
  ['個人風格、曝光、主動介紹自己', '為小品牌拍一支本人出鏡的產品影片', '講稿、拍攝、剪輯和重拍次數', '對方點名要你的講法，願意約時間談合作', '每次都花很多時間追不同題材，卻說不出你最想服務誰'],
  ['定價、手藝、實際收入', '幫小店做一份每月收支表，再教老闆怎麼自己填', '表格交付、一次教學和後續更新', '客人知道你能做到哪一步，願意按方案付費', '只看收到多少錢，忘了算準備、修改和溝通時間'],
  ['教學、寫作、資訊整理、交流', '把一個大家常問的問題做成短影片，再延伸成一堂入門課', '上課時間、練習資料和課後問答', '看完免費內容的人帶著更具體的問題來問課', '每次都免費重講完整內容，讓人不知道付費課能多學到什麼'],
  ['居家、照顧、安心感、熟客', '用視訊幫一位客人規劃房間收納，交一份可照做的配置圖', '視訊、配置圖、購物清單與修改次數', '客人用過方法後，願意再請你規劃另一個空間', '把交通、準備或工具支出當成自己應該吸收的費用'],
  ['創意、表演、遊戲、親子體驗', '辦一場讓孩子邊玩邊學的親子活動', '活動時間、適合年齡、材料和家長說明', '參加過的人主動問有沒有下一場，或願意推薦給朋友', '每一場都從頭做新道具，讓票價追不上準備時間'],
  ['日常服務、細節、手藝、流程', '替一間常忙到漏單的小店做一張出貨清單', '整理流程、教一次用法和上線後的修改', '店家真的會照著用，願意請你處理下一段流程', '加上太多功能，現場的人反而用不下去'],
  ['一對一、客戶需求、報價、合約', '用視訊幫想轉職的人整理困難，最後給一份求職方向摘要', '諮詢多久、摘要寫到哪裡，以及是否另約追蹤', '聊過以後對方能說出你解決了什麼，願意預約正式服務', '對方想到新問題就一直免費加問，原本的工作一直做不完'],
  ['合作資源、分工、共同成本、分帳', '和會拍片的人合辦一場課，由你負責招生與教材', '誰付工具費、誰回學員訊息、收入怎麼分', '雙方知道自己做哪一段，做完可以按約定結算', '只談收入怎麼分，還沒談墊錢、退款和臨時取消由誰處理'],
  ['研究、跨文化、專業知識、長期學習', '把你研究過的主題做成一堂給初學者的付費講座', '講座時間、講義、回看期限和提問方式', '有人願意為省下查資料的時間買你的課或報告', '內容越做越大，初學者反而找不到他原本要的答案'],
  ['管理、作品成果、責任、報酬', '替知識品牌帶一個從排課到上架的專案', '上架交付、誰做決定，以及追加工作怎麼計價', '對方願意把預算和決策交給你，也肯為完成的成果付費', '工作愈接愈多，但誰能決定事情、什麼算完成一直沒講清楚'],
  ['同好、社群、會員、口碑', '開一個每月聚一次的線上共學小班', '聚會次數、群組回覆和新成員怎麼加入', '原來的成員想續留，還邀有同樣需求的人進來', '把群組做成整天都要回訊息的客服，收費卻沒有算進這段時間'],
  ['想像力、內在感受、幕後創作、休息', '把一個說不出口的心情做成短音檔、插畫故事或書寫練習', '作品格式、使用範圍、修改次數和交稿日', '有人說出作品在哪個生活情境幫到他，並想買來自己用或送人', '把每個委託都做成全新作品，最後連創作和休息的時間都不夠']
];
const bodies = {
  sun: '太陽', moon: '月亮', mercury: '水星', venus: '金星', mars: '火星',
  jupiter: '木星', saturn: '土星', uranus: '天王星', neptune: '海王星', pluto: '冥王星'
};

function reportSections(report, chart) {
  const ranked = [...report].sort((a, b) =>
    b.planets.length - a.planets.length ||
    Number(b.planets.includes('太陽')) - Number(a.planets.includes('太陽')) ||
    a.house - b.house
  );
  const [primary] = ranked;
  const activeHouses = new Set(report.map(entry => entry.house));
  const [jobs, sector, example] = careerProfiles[primary.house - 1];
  const hasCoursePair = activeHouses.has(3) && activeHouses.has(5);
  const career = hasCoursePair
    ? courseCareer
    : { jobs, transfer: '可以往' + sector + '找。', example };
  const work = [
    { label: '2027 年優先找這些職缺', text: career.jobs + '。' },
    { label: '想轉職，可以往哪裡找？', text: career.transfer + ' ' + career.example + ' 即使想找正職，這份作品也可以做成公開連結，讓面試官直接看到你怎麼做。' }
  ];
  const venus = report.find(entry => entry.planets.includes('金星'));
  const [moneyTitle, moneyText] = venusMoney[venus.house - 1];
  const moneyTalent = [{
    label: moneyTitle,
    text: moneyText + ' 想知道這份本事能不能用在工作或斜槓，可以先試著' + moneyExamples[venus.house - 1][1] + '。如果你想讓更多人看見，也能用手機拍一小段示範，讓對方知道你能幫什麼。',
    basis: '你的金星落在第 ' + venus.house + ' 宮。'
  }];
  const careerStory = hasCoursePair
    ? '如果你曾把一件難懂的事講到別人願意跟著做，這項本事值得多用。想轉職，可以看課程企劃或教學內容；想先試水溫，可以挑一個熟悉的題目，帶一次小班或拍一段短教學。'
    : primary.description + ' 這份本事可以用在' + career.jobs + '。' + career.example;
  const support = report.filter(entry => [2, 9, 10].includes(entry.house)).map(entry => ({
    2: '把拿手的事做成有價格的服務',
    9: '把鑽研過的東西整理成一堂課',
    10: '管進度、帶人把事情做完'
  })[entry.house]);
  const careerExample = moneyExamples[hasCoursePair ? 2 : primary.house - 1];
  const onlineExample = moneyExamples[venus.house - 1];
  const careerParagraphs = [
    careerStory + (support.length ? ' 你也有機會' + support.join('，或') + '。' : ''),
    '找工作時，我會建議你先用「' + career.jobs + '」去看職缺。' + career.transfer + ' 看職缺描述時，留意公司每天要你交什麼成果。' + career.example + ' 面試時把你原本遇到的問題、你做了什麼、最後差在哪裡講清楚。你可以用以前的案子，也可以用一個自己做的小樣本。',
    '如果你喜歡直接面對人，可以找一個會讓你接觸學員或客戶的工作，看看你喜不喜歡現場解答。如果你比較喜歡做完再交出去，可以選有固定成果的內容或專案工作。像是' + careerExample[1] + '，你可以拿這個情境說清楚你負責的部分，讓面試官看得出你會怎麼分配時間、遇到問題時會怎麼處理。',
    '想先保留正職、試一點副業，我會再看你的金星。你的強項是「' + moneyTitle + '」。' + moneyText + ' 比如你可以' + onlineExample[1] + '。先挑你做起來最順的方式：可以當面帶一次，也可以用視訊示範。用九紫離火運的命理觀點來看，公開分享是一種讓人認識你本事的做法。如果你喜歡拍影片，就拍一小段。平常更喜歡跟人面對面聊，也可以先從熟人介紹或小型活動開始。',
    '要選第一步，我會請你想像同樣一件事連續做三次。哪一段會讓你越做越順，哪一段會讓你很想逃開？找職缺時就找能讓你多做前者的工作。試副業時，可以用「' + onlineExample[3] + '」當成有人願意買單的線索。等你拿到真實回饋，再決定要把它當成加薪的本事、下一份工作的作品，還是另外長出一條收入。'
  ];
  const houseEvidence = [{
    text: careerParagraphs.join('\n\n'),
    basis: '有星的位置：' + report.map(entry => '第 ' + entry.house + ' 宮（' + entry.title + '）').join('、') + '。'
  }];
  const cusps = chart.houses.cusps;
  const periods = [
    { date: '上半年', sign: 4, signName: '獅子座' },
    { date: '下半年', sign: 5, signName: '處女座' }
  ];
  const houseDays = periods.map(() => Array(12).fill(0));
  for (let day = 0; day < 365; day++) {
    const date = new Date(Date.UTC(2027, 0, day + 1, 12));
    const longitude = Blueprint.lonOf('Jupiter', date);
    const period = periods.findIndex(({ sign }) => sign === Math.floor(longitude / 30));
    if (period === -1) continue;
    const house = Blueprint.houseOf(longitude, cusps);
    houseDays[period][house - 1]++;
  }
  const wealth = periods.map(({ date, signName }, index) => {
    const days = houseDays[index];
    const mainHouse = days.indexOf(Math.max(...days));
    const [keywords, example, scope, signal, pitfall] = moneyExamples[mainHouse];
    const phase = index === 0
      ? '獅子座的關鍵字是表達、舞台和自信。用九紫離火運的命理觀點來看，這也呼應了用影像讓人認識你。可以用手機拍一個有前後差別的例子，讓對方看懂他遇到的是什麼問題、你會怎麼處理，以及他可以得到什麼。'
      : '處女座的關鍵字是細節、服務和改進。用白話說，這段適合把已經有人想買的東西做順。不管你在現場或線上接案，都可以先把預約、付款和對方會拿到什麼說清楚。再把常被問的問題寫成一張說明。下一位客人來時，你就有更多時間談他真正需要的事。';
    const plan = index === 0
      ? '想知道方向有沒有對，可以留意這個訊號：' + signal + '。有了這種回應，就可以從小案或單次服務開始。把對方問得最多的一句話記下來，下次介紹自己時從那個問題講起，比只貼一堆作品更容易讓人知道怎麼找你。'
      : '談價格時，拿「' + scope + '」當作方案說明。回頭看做這件事實際花了多少時間，特別留意你會不會「' + pitfall + '」。如果詢問的人不少卻做得很累，可以先把最常超時的部分改成加購，或把交付縮成一份你做得完、客人也用得上的成果。';
    return {
      label: date + '｜' + wealthHeadings[mainHouse][index],
      text: [
        jupiterThemes[mainHouse][index] + ' 這段可以留意的題目有' + keywords + '。',
        phase + ' 比如你可以' + example + '。先用幾句話說明你在幫誰、他原本卡在哪裡、做完會有什麼改變。客人越能想像自己拿到的結果，越容易和你把下一步談清楚。',
        plan
      ].join('\n\n'),
      basis: '木星在' + signName + '，這段時間主要經過你的第 ' + (mainHouse + 1) + ' 宮。木星在 2027 年 7 月 26 日換座，頁面用上下半年方便閱讀。'
    };
  });
  const emailExtra = {
    label: '想轉職、斜槓或創業，你可以怎麼開始？',
    text: [
      '你可以先從自己的金星天賦「' + moneyTitle + '」想一個小題目。比如' + onlineExample[1] + '，先做一次給真的用得到的人。有人回頭再問，或願意介紹別人來，才有更多線索知道這件事有沒有需求。',
      '如果想轉職，可以把這次做過的事放進作品集，對照「' + career.jobs + '」有哪些工作真的用得到。想斜槓，可以先做一次小案或小班，確認自己喜歡，也留得出時間。想創業，再多問一句：對方願不願意付費、希望拿到什麼？有答案以後，再想要做實體、線上，或兩種都用。'
    ].join('\n\n')
  };
  return { work, moneyTalent, houseEvidence, wealth, emailExtra };
}
function getHouseReport(placements) {
  return talents.flatMap(([title, description], index) => {
    const house = index + 1;
    const planets = Object.keys(placements).filter(name => placements[name] === house);
    return planets.length ? [{ house, planets, title, description }] : [];
  });
}
function buildReportEmail({ work, moneyTalent, houseEvidence, wealth, emailExtra }) {
  const subject = '你的 2027 天賦工作與財富報告';
  const emailContent = [
    { label: '你好，這是你的天賦快測結果', text: '這封信會告訴你擅長什麼、可以做哪些副業，以及 2027 年的兩段賺錢重點。' },
    ...work,
    { ...moneyTalent[0], label: '你的賺錢天賦優勢｜' + moneyTalent[0].label },
    { ...houseEvidence[0], label: '事業總結' },
    ...wealth,
    emailExtra,
    { label: '怎麼判斷這個方向適不適合你？', text: '從報告挑一個你有興趣的方向，對照一件你做過、也有人說做得好的事。再找一個小機會試試看，例如帶一次活動、做一份作品，或跟做這行的人聊聊。試完記下三件事：你做得順不順、對方有沒有用到、你願不願意再做一次。這些回饋能幫你決定要繼續試，還是換個方向。' }
  ];
  emailContent.push({ label: workshopInvitation.label, text: workshopInvitation.text }, { label: '點我報名', url: workshopUrl });
  return { subject, emailContent };
}






