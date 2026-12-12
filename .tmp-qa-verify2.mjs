import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'domcontentloaded', timeout: 60000 });
const t0 = Date.now();
for (const ms of [200, 600, 1000]) {
  const wait = ms - (Date.now()-t0); if (wait>0) await new Promise(r=>setTimeout(r,wait));
  const s = await page.evaluate(()=>{const el=document.querySelector('[data-overture]'); if(!el) return 'gone'; const inner=el.querySelector('.overture__inner'); return {vis:getComputedStyle(inner).visibility, parentVis:getComputedStyle(el).visibility, inMain: !!el.closest('#main')};});
  console.log(ms, JSON.stringify(s));
  await page.screenshot({path:`/vercel/sandbox/repo/test-artifacts/v3/qa-fix-intro-${ms}.png`});
}
await new Promise(r=>setTimeout(r,2200));
// how panel phone
await page.evaluate(()=>window.scrollTo(0, 4430 + 3376*0.55 - 422));
await new Promise(r=>setTimeout(r,1200));
const g = await page.evaluate(()=>{const e=document.querySelector('.how__eyebrow, .how__head p'); const b=e.getBoundingClientRect(); const nav=document.querySelector('[data-nav]').getBoundingClientRect(); return {eyebrow:{x:Math.round(b.x),y:Math.round(b.y)}, navBottom:Math.round(nav.bottom), lineOpacity:[...document.querySelectorAll('.how__line')].map(l=>getComputedStyle(l).opacity)};});
console.log('how', JSON.stringify(g));
await page.screenshot({path:'/vercel/sandbox/repo/test-artifacts/v3/qa-fix-how-390.png'});
await browser.close();
