const deliveryEndpoint = window.TALENT_DELIVERY_URL || '';

const birth = document.querySelector('#birth');
const result = document.querySelector('#result');
const delivery = document.querySelector('#delivery');
const retryMail = document.querySelector('#retry-mail');
const deliveryStatus = document.querySelector('#delivery-status');
const cities = new Map();
let currentReport = null;

for (const [region, entries] of window.BLUEPRINT_CITIES) {
  const group = document.createElement('optgroup');
  group.label = region;
  for (const [name, lat, lon, tz] of entries) {
    cities.set(name, { lat, lon, tz });
    group.append(new Option(name, name));
  }
  birth.elements.city.append(group);
}

const localToday = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Taipei' }).format(new Date());
birth.elements.date.max = localToday;

function getPlacements(date, time, city) {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const { lat, lon, tz } = cities.get(city);
  const { date: utc } = Blueprint.localToUTC(year, month, day, hour, minute, tz);
  const actual = new Intl.DateTimeFormat('sv-SE', { timeZone: tz, dateStyle: 'short', timeStyle: 'short' }).format(utc);
  if (actual !== date + ' ' + time) {
    throw new Error('這個時刻在當地時區無法對應，請核對出生時間。');
  }
  const chart = Blueprint.compute({ y: year, m: month, d: day, h: hour, mi: minute, lat, lon, tz });
  const placements = Object.fromEntries(Object.entries(bodies).map(([key, name]) =>
    [name, chart.pos[key].house]
  ));
  return { placements, chart, birthUtc: utc.toISOString() };
}

function fillSection(container, entries) {
  container.replaceChildren();
  for (const { label, text, url, basis } of entries) {
    const row = document.createElement('div');
    if (label) {
      const heading = document.createElement(url ? 'a' : 'strong');
      heading.textContent = label;
      if (url) heading.href = url;
      row.append(heading);
    }
    if (text) {
      for (const part of text.split('\n\n')) {
        const paragraph = document.createElement('p');
        paragraph.textContent = part;
        row.append(paragraph);
      }
    }
    if (basis) {
      const details = document.createElement('details');
      details.className = 'reading-basis';
      const summary = document.createElement('summary');
      summary.textContent = '看占星依據';
      const note = document.createElement('p');
      note.textContent = basis;
      details.append(summary, note);
      row.append(details);
    }
    container.append(row);
  }
}
function renderReport(placements, chart) {
  const report = getHouseReport(placements);
  document.querySelector('#result-type').textContent = '從你的星盤找方向';
  const { work, moneyTalent, houseEvidence, wealth } = reportSections(report, chart);
  const wheel = document.querySelector('#wheel');
  wheel.innerHTML = BlueprintCharts.natal({ ...chart, activeHouses: report.map(entry => entry.house) });
  document.querySelector('#wheel-caption').textContent =
    '淺橄欖色是有星的地方：第 ' + report.map(entry => entry.house).join('、') + ' 宮';
  setShareCard(wheel.querySelector('svg'), chart, moneyTalent[0].label, work[0].text, report.map(entry => entry.house));
  fillSection(document.querySelector('#work'), work);
  fillSection(document.querySelector('#money-talent'), moneyTalent);
  fillSection(document.querySelector('#wealth'), wealth.map(entry => ({ ...entry, text: entry.text.split('\n\n')[0] })));
  fillSection(document.querySelector('#house-summary'), houseEvidence.map(entry => ({ text: entry.text.split('\n\n')[0] })));
  document.querySelector('#registration-link').href = skoolUrl;
  document.querySelector('#webinar-title').textContent = webinarInvitation.label;
  document.querySelector('#webinar-description').textContent = webinarInvitation.text;
  delivery.hidden = false;
  result.hidden = false;
  document.querySelector('#result-title').focus();
}

birth.addEventListener('submit', async event => {
  event.preventDefault();
  const data = new FormData(birth);
  const button = birth.querySelector('button[type=submit]');
  const error = document.querySelector('#error');
  button.disabled = true;
  error.textContent = '';
  const name = data.get('name').trim();
  if (!name) {
    error.textContent = '請填寫你的名字或暱稱。';
    button.disabled = false;
    birth.elements.name.focus();
    return;
  }
  try {
    const birthDate = data.get('date');
    const city = data.get('city');
    const { placements, chart, birthUtc } = getPlacements(birthDate, data.get('time'), city);
    currentReport = {
      name, birthDate, city, birthUtc, email: data.get('email').trim(), consent: true,
      source: data.get('source'), interest: data.get('interest')
    };
    renderReport(placements, chart);
    await sendLead();
  } catch (failure) {
    result.hidden = true;
    delivery.hidden = true;
    currentReport = null;
    error.textContent = failure.message === '這個時刻在當地時區無法對應，請核對出生時間。'
      ? failure.message : '暫時無法排出星盤，請重新檢查出生資料。';
  } finally {
    button.disabled = false;
  }
});

async function sendLead() {
  if (!currentReport) return;
  retryMail.hidden = true;
  deliveryStatus.textContent = '正在寄送完整版…';
  try {
    if (!deliveryEndpoint) throw new Error('delivery endpoint missing');
    const response = await fetch(deliveryEndpoint, {
      method: 'POST',
      body: JSON.stringify(currentReport),
      signal: AbortSignal.timeout(25000)
    });
    const receipt = await response.json();
    if (receipt.reason === 'limit') {
      deliveryStatus.textContent = '這個 Email 今天已收到多份報告。可以先查看信箱，明天再試。';
      return;
    }
    if (!response.ok || !receipt.ok) throw new Error('submission failed');
    if (receipt.sent) {
      const prefix = receipt.alreadySent ? '這份報告稍早已寄到 ' : '報告已寄到 ';
      deliveryStatus.textContent = prefix + currentReport.email + '。如果收件匣沒看到，也可以查看垃圾郵件。';
    } else {
      deliveryStatus.textContent = '出生資料和 Email 已收到，報告還沒寄出。請稍後再試。';
      retryMail.hidden = false;
    }
  } catch {
    deliveryStatus.textContent = '這次未能確認寄送成功。請確認 Email 是否正確，再試一次。';
    retryMail.hidden = false;
  }
}

retryMail.addEventListener('click', sendLead);





