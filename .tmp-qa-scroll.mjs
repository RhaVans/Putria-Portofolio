import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle0' });
await new Promise(r=>setTimeout(r,1200));
const info = await page.evaluate(() => {
  const sels = ['section','[data-chapter]','.overture','.hero','#overture','main > *','main section'];
  const out = [];
  document.querySelectorAll('main > *, main section, [data-chapter]').forEach(el=>{
    const r = el.getBoundingClientRect();
    out.push({tag: el.tagName, cls:(el.className||'').toString().slice(0,50), id: el.id||'', top: Math.round(r.top+window.scrollY), h: Math.round(r.height), pos: getComputedStyle(el).position});
  });
  return {docH: document.body.scrollHeight, out: out.slice(0,25)};
});
console.log(JSON.stringify(info,null,1));
for (const y of [0, 700, 1400, 2100]) {
  await page.evaluate(v=>window.scrollTo(0,v), y);
  await new Promise(r=>setTimeout(r,900));
  await page.screenshot({ path: `/vercel/sandbox/repo/test-artifacts/v3/qa-scroll-${y}.png` });
}
await browser.close();
