import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,450));
await page.screenshot({path:'/vercel/sandbox/repo/test-artifacts/v3/qa-intro-450.png'});
await new Promise(r=>setTimeout(r,2200));
const how = await page.evaluate(()=>{const el=document.querySelector('[data-how-panel]')?.closest('section');const r=el?.getBoundingClientRect();return r?{top:Math.round(r.top+scrollY),h:Math.round(r.height)}:null});
console.log('how', JSON.stringify(how));
if (how) {
  await page.evaluate(y=>window.scrollTo(0,y), Math.round(how.top + how.h*0.55 - 422));
  await new Promise(r=>setTimeout(r,1100));
  await page.screenshot({path:'/vercel/sandbox/repo/test-artifacts/v3/qa-how-390.png'});
}
await browser.close();
