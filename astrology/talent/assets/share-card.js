const cardStatus = document.querySelector('#share-status');
let cardSource;
const cardSigns = ['牡羊', '金牛', '雙子', '巨蟹', '獅子', '處女', '天秤', '天蠍', '射手', '摩羯', '水瓶', '雙魚'];
const cardNames = ['風格創作家', '技能實作家', '白話翻譯家', '安心空間家', '靈感遊戲家', '細節職人', '一對一引路人', '資源連結家', '知識採集家', '專案推進家', '同好召集人', '感受故事家'];

function cardSign(longitude) {
  return cardSigns[Math.floor(Blueprint.norm(longitude) / 30)] + '座';
}

function setShareCard(svg, chart, talent, jobs, houses) {
  cardSource = {
    svg: new XMLSerializer().serializeToString(svg),
    label: cardNames[chart.pos.venus.house - 1],
    venus: cardSign(chart.pos.venus.lon),
    signs: [cardSign(chart.pos.sun.lon), cardSign(chart.pos.moon.lon), cardSign(chart.houses.asc)],
    talent,
    jobs,
    houses: houses.join('、')
  };
  document.querySelector('#card-name').textContent = '你的天賦名片｜' + cardSource.label;
  cardStatus.textContent = '';
}

function wrappedCardText(context, content, x, y, width, lineHeight) {
  let line = '';
  for (const character of content) {
    if (line && context.measureText(line + character).width > width) {
      context.fillText(line, x, y);
      y += lineHeight;
      line = '';
    }
    line += character;
  }
  context.fillText(line, x, y);
  return y + lineHeight;
}

async function makeShareCard() {
  const { svg, label, venus, signs, talent, jobs, houses } = cardSource;
  const source = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const context = canvas.getContext('2d');
    context.fillStyle = '#eee5d7';
    context.fillRect(0, 0, 1080, 1350);
    context.fillStyle = '#fdf8ee';
    context.fillRect(36, 36, 1008, 1278);
    context.strokeStyle = '#c9b79e';
    context.lineWidth = 3;
    context.strokeRect(36, 36, 1008, 1278);
    context.fillStyle = '#853d32';
    context.fillRect(36, 36, 1008, 9);
    context.textAlign = 'center';
    const font = '"Microsoft JhengHei", "PingFang TC", sans-serif';
    context.font = '600 32px ' + font;
    context.fillText('命運編輯部｜2027 天賦與財富快測', 540, 118);
    context.fillStyle = '#332923';
    context.font = '700 66px ' + font;
    context.fillText(label, 540, 205);
    context.fillStyle = '#625044';
    context.font = '500 27px ' + font;
    context.fillText('金星在' + venus + '｜我的天賦星盤卡', 540, 254);
    context.drawImage(image, 255, 269, 570, 570);
    const pointLabels = ['太陽', '月亮', '上升'];
    context.font = '600 21px ' + font;
    for (let index = 0; index < signs.length; index++) {
      const x = 180 + index * 250;
      context.fillStyle = '#efe3d2';
      context.fillRect(x, 848, 220, 52);
      context.fillStyle = '#625044';
      context.fillText(pointLabels[index] + ' ' + signs[index], x + 110, 882);
    }
    context.fillStyle = '#853d32';
    context.font = '600 27px ' + font;
    context.fillText('我可以多用的一項本事', 540, 957);
    context.fillStyle = '#332923';
    context.font = '700 42px ' + font;
    const nextLine = wrappedCardText(context, talent, 540, 1014, 900, 53);
    context.font = '400 29px ' + font;
    const afterJobs = wrappedCardText(context, '可以探索的工作：' + jobs.replace(/。$/, ''), 540, nextLine + 9, 850, 40);
    context.fillStyle = '#625044';
    context.font = '500 22px ' + font;
    context.fillText('有星的宮位｜' + houses, 540, Math.max(afterJobs + 12, 1215));
    context.fillText('2027 天賦與財富快測 · 命運編輯部', 540, 1282);
    return await new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG encoding failed')), 'image/png');
    });
  } finally {
    URL.revokeObjectURL(source);
  }
}

document.querySelector('#copy-card').addEventListener('click', async () => {
  if (!cardSource) return;
  try {
    if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') throw new Error('Clipboard unavailable');
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': makeShareCard() })]);
    cardStatus.textContent = '星盤卡已複製，可以貼到 Skool 貼文。';
  } catch {
    cardStatus.textContent = '這個瀏覽器無法直接複製圖片。可下載後，到 Skool 貼文上傳。';
  }
});

document.querySelector('#save-card').addEventListener('click', async () => {
  if (!cardSource) return;
  try {
    const blob = await makeShareCard();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '我的2027天賦星盤卡.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    cardStatus.textContent = '星盤卡已準備下載。';
  } catch {
    cardStatus.textContent = '暫時無法產生星盤卡，請再試一次。';
  }
});

