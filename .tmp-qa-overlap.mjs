import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'domcontentloaded' });
const probe = () => page.evaluate(() => {
  const els = [...document.querySelectorAll('body *')].filter(el => (el.textContent||'').trim() && !el.children.length);
  const out = [];
  for (let i=0;i<els.length;i++) for (let j=i+1;j<els.length;j++) {
    const a=els[i].getBoundingClientRect(), b=els[j].getBoundingClientRect();
    if (!a.width||!b.width) continue;
    const ox = Math.min(a.right,b.right)-Math.max(a.left,b.left);
    const oy = Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
    if (ox>1 && oy>1) out.push([els[i].textContent.trim().slice(0,18), els[i].className.toString().slice(0,40), Math.round(ox), Math.round(oy), els[j].textContent.trim().slice(0,18), els[j].className.toString().slice(0,40)]);
  }
  return out;
});
for (const t of [800, 1600, 3000]) {
  await new Promise(r=>setTimeout(r, t===800?800:800));
  console.log('--- t~'+t, JSON.stringify(await probe()));
}
await page.screenshot({path:'/vercel/sandbox/repo/test-artifacts/v3/qa-phone-load.png'});
await browser.close();
