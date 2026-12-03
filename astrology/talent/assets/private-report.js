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
    const entries = document.querySelector('#report-entries');
    for (const { label, text, basis, url } of report.entries) {
      const section = document.createElement('section');
      if (url === 'https://www.skool.com/rewrite-your-destiny-7589/classroom') {
        const link = document.createElement('a');
        link.className = 'button';
        link.href = url;
        link.textContent = label;
        section.append(link);
      } else {
        const heading = document.createElement('h2');
        heading.textContent = label;
        section.append(heading);
        for (const content of (text || '').split('\n\n').filter(Boolean)) {
          const paragraph = document.createElement('p');
          paragraph.textContent = content;
          section.append(paragraph);
        }
        if (basis) {
          const details = document.createElement('details');
          const summary = document.createElement('summary');
          summary.textContent = '看占星依據';
          const note = document.createElement('p');
          note.textContent = basis;
          details.append(summary, note);
          section.append(details);
        }
      }
      entries.append(section);
    }
    status.hidden = true;
  } catch {
    status.textContent = '目前無法開啟這份報告。請確認你使用信件裡的完整連結，或稍後再試。';
  }
}

openPersonalReport();
