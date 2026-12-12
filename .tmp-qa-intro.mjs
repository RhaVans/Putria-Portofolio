import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
const t0 = Date.now();
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'domcontentloaded', timeout: 60000 });
for (const ms of [80,250,500,900,1400,2000,2600]) {
  const wait = ms - (Date.now()-t0);
  if (wait>0) await new Promise(r=>setTimeout(r, wait));
  await page.screenshot({path:`/vercel/sandbox/repo/test-artifacts/v3/qa-intro-${ms}.png`});
}
const state = await page.evaluate(()=>({intro: document.querySelector('[data-intro], .intro, #intro')?.outerHTML.slice(0,200)||'none', seen: localStorage.getItem('po-intro')}));
console.log(JSON.stringify(state));
await browser.close();
