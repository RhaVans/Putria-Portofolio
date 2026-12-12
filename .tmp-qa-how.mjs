import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,2600));
const secs = await page.evaluate(()=>[...document.querySelectorAll('main section, main [data-chapter]')].map(el=>{const r=el.getBoundingClientRect();return {id: el.id||el.className.split(' ')[0], top: Math.round(r.top+scrollY), h: Math.round(r.height)}}));
console.log(JSON.stringify(secs));
const how = secs.find(s=>/how/i.test(s.id));
if (how) {
  for (const f of [0.2,0.5,0.8]) {
    await page.evaluate(y=>window.scrollTo(0,y), Math.round(how.top + how.h*f - 450));
    await new Promise(r=>setTimeout(r,900));
    await page.screenshot({path:`/vercel/sandbox/repo/test-artifacts/v3/qa-how-${Math.round(f*100)}.png`});
  }
}
await browser.close();
