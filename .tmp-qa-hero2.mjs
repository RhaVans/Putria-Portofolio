import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,3000));
const dist = await page.evaluate(()=> document.getElementById('hero').offsetHeight - window.innerHeight);
for (const p of [0,0.55]) {
  await page.evaluate(y=>window.scrollTo(0,y), Math.round(dist*p));
  await new Promise(r=>setTimeout(r,900));
  await page.screenshot({path:`/vercel/sandbox/repo/test-artifacts/v3/qa-fix-hero-${Math.round(p*100)}.png`});
}
await browser.close();
