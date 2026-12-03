const cardStatus = document.querySelector('#share-status');
let cardSource;

function setShareCard(chart, talent, jobs) {
  cardSource = { svg: new XMLSerializer().serializeToString(chart), talent, jobs };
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
  const { svg, talent, jobs } = cardSource;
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
    context.fillText('我的天賦星盤卡', 540, 213);
    context.drawImage(image, 204, 243, 672, 672);
    context.fillStyle = '#853d32';
    context.font = '600 29px ' + font;
    context.fillText('我可以多用的一項本事', 540, 942);
    context.fillStyle = '#332923';
    context.font = '700 44px ' + font;
    const nextLine = wrappedCardText(context, talent, 540, 1007, 900, 58);
    context.font = '400 31px ' + font;
    wrappedCardText(context, '可以探索的工作：' + jobs, 540, nextLine + 18, 855, 43);
    context.fillStyle = '#625044';
    context.font = '500 24px ' + font;
    context.fillText('你呢？也來分享你的天賦星盤卡。', 540, 1248);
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
