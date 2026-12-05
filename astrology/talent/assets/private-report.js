const reportChapters = [
  { id: 'money-talent', title: '你可以靠什麼本事賺錢？', matches: /^你的賺錢天賦/, palette: ['#ead9bc', '#853d32', '#a27845'] },
  { id: 'career-path', title: '想換工作，可以往哪裡看？', matches: /^2027 年優先|^想轉職|^事業總結/, palette: ['#e8e8d9', '#4a5340', '#99946a'] },
  { id: 'year-outlook', title: '2027 的收入，怎麼多一條路？', matches: /^(上半年|下半年|7 月)/, palette: ['#f1dfd6', '#803f37', '#b58370'] },
  { id: 'next-move', title: '如果想多試一步', matches: /^完整版加頁|^想轉職、斜槓或創業|^怎麼判斷|^如果你正在|^12 月底/, palette: ['#e9dfce', '#625044', '#a6855d'] }
];

const reportOpeningLines = [
  [/^你的賺錢天賦/, '如果身邊的人總找你幫同一種忙，那件你做得順手的事，有沒有可能也有人願意付費？'],
  [/^2027 年優先/, '職缺太多時，可以先縮小範圍。下面這幾個職稱，值得你先打開看看。'],
  [/^想轉職，可以/, '換一份工作，手上有哪些經驗能一起帶過去？先從你已經做過的事找線索。'],
  [/^事業總結/, '想想上一次有人說「這件事交給你，我比較放心」。他看見的，可能就是你下一份工作想多用的本事。'],
  [/^上半年|^7 月 26 日前/, '如果有人第一次認識你，他要看見什麼，才知道有一件事可以請你幫忙？'],
  [/^下半年|^7 月 26 日起/, '假設明天有人想付錢請你幫忙，你能一句話說清楚他會拿到什麼嗎？'],
  [/^完整版加頁|^想轉職、斜槓或創業/, '如果只花一點時間試一個方向，哪種做法最能讓你知道自己喜不喜歡？'],
  [/^怎麼判斷/, '有些工作聽起來很適合，做過一次才知道感覺如何。你可以用下面三個問題看結果。'],
  [/^如果你正在|^12 月底/, '如果兩條路都想試，可以帶著同一個問題來：我已經會的東西，在哪條路上最用得上？']
];
function highlightReportText(paragraph, content, label, index) {
  const sentences = content.match(/[^。！？]+[。！？]?/g) || [];
  const first = sentences[0]?.trim();
  const action = sentences.find(sentence =>
    /比如你可以|可以先試著|可以先從|適合把|可以往|可以看|談價格時|可以留意這個訊號|第一步|面試時把|試完記下/.test(sentence)
  )?.trim();
  const jobs = /^2027 年優先/.test(label);
  const selected = jobs ? first : action || (index === 0 ? first : '');
  if (!selected || (!jobs && selected.length > 78)) {
    paragraph.textContent = content;
    return;
  }

  const start = content.indexOf(selected);
  const emphasis = document.createElement(jobs ? 'strong' : 'mark');
  emphasis.className = jobs ? 'report-job-highlight' : 'report-text-highlight';
  emphasis.textContent = selected;
  paragraph.append(content.slice(0, start), emphasis, content.slice(start + selected.length));
}
function appendReportEntry(chapter, { label, text, basis, url }) {
  const section = document.createElement('section');
  section.className = 'report-entry';
  if (!url) {
    const heading = document.createElement('h3');
    heading.textContent = label.replace(/^(你的賺錢天賦優勢|完整版加頁)｜/, '');
    section.append(heading);
    const opening = reportOpeningLines.find(([pattern]) => pattern.test(label))?.[1];
    if (opening) {
      const hook = document.createElement('p');
      hook.className = 'report-hook';
      hook.textContent = opening;
      section.append(hook);
    }
    for (const [index, content] of (text || '').split('\n\n').filter(Boolean).entries()) {
      const paragraph = document.createElement('p');
      highlightReportText(paragraph, content, label, index);
      section.append(paragraph);
    }
    if (basis) {
      const details = document.createElement('details');
      details.className = 'reading-basis';
      const summary = document.createElement('summary');
      summary.textContent = '看占星依據';
      const note = document.createElement('p');
      note.textContent = basis;
      details.append(summary, note);
      section.append(details);
    }
  }
  chapter.append(section);
}

function chapterArt(chapter) {
  if (chapter.id === 'next-move') {
    const portrait = document.createElement('img');
    portrait.className = 'chapter-art chapter-portrait';
    portrait.src = 'assets/teacher.webp';
    portrait.alt = '命運編輯部的占星老師';
    portrait.width = 800;
    portrait.height = 1200;
    portrait.loading = 'lazy';
    return portrait;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 360;
  canvas.className = 'chapter-art';
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  if (!context) return canvas;
  const [paper, ink, accent] = chapter.palette;
  const gradient = context.createLinearGradient(0, 0, 720, 360);
  gradient.addColorStop(0, '#fdf8ee');
  gradient.addColorStop(1, paper);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 720, 360);
  context.strokeStyle = accent;
  context.lineWidth = 2;
  context.strokeRect(24, 24, 672, 312);
  for (let index = 0; index < 42; index++) {
    const x = 45 + (index * 113) % 620;
    const y = 47 + (index * 79) % 260;
    context.fillStyle = index % 5 ? accent : ink;
    context.globalAlpha = index % 5 ? .46 : .8;
    context.beginPath();
    context.arc(x, y, index % 5 ? 1.35 : 2.3, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  context.save();
  context.translate(360, 180);
  context.strokeStyle = ink;
  context.fillStyle = ink;
  context.lineWidth = 2.6;

  if (chapter.id === 'money-talent') {
    for (const radius of [45, 91, 124]) {
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.stroke();
    }
    for (let step = 0; step < 12; step++) {
      const angle = (step * Math.PI) / 6;
      context.beginPath();
      context.moveTo(100 * Math.cos(angle), 100 * Math.sin(angle));
      context.lineTo(113 * Math.cos(angle), 113 * Math.sin(angle));
      context.stroke();
    }
    context.beginPath();
    context.arc(0, -10, 16, 0, Math.PI * 2);
    context.moveTo(0, 6);
    context.lineTo(0, 36);
    context.moveTo(-11, 23);
    context.lineTo(11, 23);
    context.stroke();
  } else if (chapter.id === 'career-path' || chapter.id === 'next-move') {
    for (let index = -2; index <= 2; index++) {
      const dx = index * 41;
      context.beginPath();
      context.moveTo(0, 109);
      context.bezierCurveTo(0, 24, dx * 1.55, 8, dx * 1.92, -89 + Math.abs(index) * 9);
      context.stroke();
      context.beginPath();
      context.arc(dx * 1.92, -89 + Math.abs(index) * 9, 5, 0, Math.PI * 2);
      context.fill();
    }
  } else {
    for (const x of [-91, 91]) {
      context.beginPath();
      context.arc(x, 0, 72, 0, Math.PI * 2);
      context.stroke();
    }
    context.beginPath();
    context.ellipse(0, 0, 223, 56, -0.19, 0, Math.PI * 2);
    context.stroke();
    for (const x of [-91, 91]) {
      context.beginPath();
      context.arc(x, 0, 19, 0, Math.PI * 2);
      if (x < 0) context.fill(); else context.stroke();
    }
  }
  context.restore();
  return canvas;
}

function chapterFor(entry) {
  if (entry.url) return reportChapters[3];
  return reportChapters.find(chapter => chapter.matches.test(entry.label || ''));
}

function renderPersonalReport(entries) {
  entries = entries.filter(entry => !entry.url &&
    !/^(如果你正在兩條路之間猶豫|12 月底｜線上占星說明會|知道自己的天賦了，下一步要怎麼走？|想做斜槓，卻不知道選什麼？想做命理，又不知道怎麼開始？|看完你的天賦，哪個方向值得先試？)$/.test(entry.label));
  const root = document.querySelector('#report-entries');
  const nav = document.querySelector('#report-nav');
  const others = entries.filter(entry => !chapterFor(entry) && !/^你好，這是/.test(entry.label || ''));
  if (others.length) {
    const section = document.createElement('section');
    const heading = document.createElement('h2');
    heading.textContent = '報告補充';
    section.append(heading);
    for (const entry of others) appendReportEntry(section, entry);
    root.append(section);
  }
  for (const chapter of reportChapters) {
    const items = entries.filter(entry => chapterFor(entry) === chapter);
    if (!items.length) continue;
    const section = document.createElement('section');
    section.id = chapter.id;
    section.className = 'visual-chapter';
    const heading = document.createElement('h2');
    heading.textContent = chapter.title;
    const link = document.createElement('a');
    link.href = '#' + chapter.id;
    link.textContent = chapter.title;
    link.addEventListener('click', event => {
      event.preventDefault();
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      section.scrollIntoView({ block: 'start' });
    });
    nav.append(link);
    section.append(heading, chapterArt(chapter));
    for (const entry of items) appendReportEntry(section, entry);
    root.append(section);
  }
  const invitation = document.createElement('section');
  renderWorkshopInvitation(invitation);
  root.append(invitation);
  nav.hidden = !nav.children.length;

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(changes => {
      for (const change of changes) {
        if (!change.isIntersecting) continue;
        change.target.classList.add('chapter-in-view');
        observer.unobserve(change.target);
      }
    }, { threshold: 0.12 });
    root.querySelectorAll('.visual-chapter').forEach(section => observer.observe(section));
  }
  const progress = document.querySelector('.reading-progress span');
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 1) + ')';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

async function openPersonalReport() {
  const status = document.querySelector('#report-status');
  const key = location.hash.slice(1);
  if (!window.TALENT_DELIVERY_URL || !/^[a-f0-9]{64}$/.test(key)) {
    status.textContent = '請從 Email 裡的「開啟我的完整報告」按鈕進入。';
    return;
  }

  try {
    const endpoint = new URL(window.TALENT_DELIVERY_URL);
    endpoint.searchParams.set('report', key);
    const response = await fetch(endpoint, { cache: 'no-store', referrerPolicy: 'no-referrer' });
    const report = await response.json();
    if (!response.ok || !report.ok || !Array.isArray(report.entries)) throw new Error('missing report');
    const intro = document.querySelector('#report-opening');
    intro.textContent = '工作做了這麼久，有沒有哪件別人覺得難的事，你反而做得順？先帶著這個問題看報告。你可能會在下面找到一項值得拿去談工作、試副業，或做成收入的本事。';
    intro.hidden = false;
    renderPersonalReport(report.entries);
    status.hidden = true;
  } catch {
    status.textContent = '目前無法開啟這份報告。請確認你使用信件裡的完整連結，或稍後再試。';
  }
}

openPersonalReport();







