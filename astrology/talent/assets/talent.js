const deliveryEndpoint = window.TALENT_DELIVERY_URL || '';

const birth = document.querySelector('#birth');
const result = document.querySelector('#result');
const delivery = document.querySelector('#delivery');
const emailForm = document.querySelector('#email-form');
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
// 教材圖上的宮頭與行星度分，供中文範例盤重繪。
const sampleAsc = 145 + 54 / 60;
const sampleHouses = {
  asc: sampleAsc, cusps: Array.from({ length: 12 }, (_, i) => Blueprint.norm(sampleAsc + i * 30))
};
const samplePositions = Object.fromEntries(Object.entries({
  sun: [187, 51], moon: [245, 4], mercury: [199, 36], venus: [216, 53],
  mars: [99, 58], jupiter: [177, 55], saturn: [312, 1], uranus: [284, 4],
  neptune: [286, 11], pluto: [231, 11], nnode: [265, 19]
}).map(([key, [degrees, minutes]]) => [
  key, { lon: degrees + minutes / 60, retro: key === 'saturn' }
]));

function showWheel(chart, report) {
  const wheel = document.querySelector('#wheel');
  const caption = document.querySelector('#wheel-caption');
  const sample = {
    houses: sampleHouses,
    pos: samplePositions,
    aspects: Blueprint.aspects(samplePositions, Object.keys(bodies))
  };
  wheel.innerHTML = BlueprintCharts.natal({ ...(chart || sample), activeHouses: report.map(entry => entry.house) });
  caption.textContent = (chart ? '' : '教材範例｜') + '淺橄欖色標出有星的宮位：' + report.map(entry => entry.house).join('、') + ' 宮';
}
function renderReport(placements, sample, chart, lead) {
  const report = getHouseReport(placements);
  document.querySelector('#result-type').textContent = sample ? '報告範例' : '你的本命星盤';
  const { work, moneyTalent, houseEvidence, wealth, emailExtra } = reportSections(report, chart || { houses: sampleHouses });
  showWheel(chart, report);
  fillSection(document.querySelector('#work'), work);
  fillSection(document.querySelector('#money-talent'), moneyTalent);
  fillSection(document.querySelector('#wealth'), wealth);
  fillSection(document.querySelector('#house-summary'), houseEvidence);
  const { subject, emailContent } = buildReportEmail({ work, moneyTalent, houseEvidence, wealth, emailExtra });
  document.querySelector('#mail-subject').textContent = subject;
  const registrationLink = document.querySelector('#registration-link');
  registrationLink.href = skoolUrl;
  document.querySelector('#webinar-title').textContent = webinarInvitation.label;
  document.querySelector('#webinar-description').textContent = webinarInvitation.text;
  fillSection(document.querySelector('#mail-body'), emailContent);
  currentReport = sample ? null : lead;
  delivery.hidden = false;
  emailForm.hidden = sample;
  deliveryStatus.textContent = deliveryEndpoint ? '' : '預覽版尚未開通寄送。';
  emailForm.querySelector('button').disabled = !deliveryEndpoint;
  result.hidden = false;
  document.querySelector('#result-title').focus();
}

birth.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(birth);
  const error = document.querySelector('#error');
  error.textContent = '';
  try {
    const birthDate = data.get('date');
    const city = data.get('city');
    const { placements, chart, birthUtc } = getPlacements(birthDate, data.get('time'), city);
    renderReport(placements, false, chart, { birthDate, city, birthUtc });
  } catch (failure) {
    result.hidden = true;
    delivery.hidden = true;
    currentReport = null;
    error.textContent = failure.message === '這個時刻在當地時區無法對應，請核對出生時間。'
      ? failure.message : '暫時無法排出星盤，請重新檢查出生資料。';
  }
});

document.querySelector('#sample').addEventListener('click', () => {
  document.querySelector('#error').textContent = '';
  renderReport({ 木星: 2, 太陽: 2, 水星: 2, 金星: 3, 冥王星: 3, 月亮: 4, 天王星: 5, 海王星: 5, 土星: 6, 火星: 11 }, true);
});

emailForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!currentReport || !deliveryEndpoint) return;
  const button = emailForm.querySelector('button');
  button.disabled = true;
  deliveryStatus.textContent = '正在寄送…';
  try {
    const response = await fetch(deliveryEndpoint, {
      method: 'POST',
      body: JSON.stringify({ email: emailForm.elements.email.value, consent: true, ...currentReport })
    });
    const receipt = await response.json();
    if (!response.ok || !receipt.ok) throw new Error('收件失敗');
    deliveryStatus.textContent = receipt.sent
      ? '解讀已送出，請查看你的信箱。'
      : '已收到你的資料。若未收到信，請稍後再試。';
    emailForm.reset();
  } catch {
    deliveryStatus.textContent = '這次寄送沒有完成，請稍後重試。';
  } finally {
    button.disabled = false;
  }
});
















