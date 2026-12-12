import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'domcontentloaded', timeout: 60000 });
const t0 = Date.now();
const rows = [];
for (let i=0;i<22;i++) {
  const s = await page.evaluate(()=>{
    const el = document.querySelector('[data-overture]');
    if (!el) return {present:false};
    const inner = el.querySelector('.overture__inner');
    const cs = getComputedStyle(el);
    return {present:true, vis: getComputedStyle(inner).visibility, clip: cs.clipPath, perf: Math.round(performance.now())};
  });
  rows.push([Date.now()-t0, JSON.stringify(s)]);
  await new Promise(r=>setTimeout(r,120));
}
console.log(rows.map(r=>r[0]+'ms '+r[1]).join('\n'));
await browser.close();
