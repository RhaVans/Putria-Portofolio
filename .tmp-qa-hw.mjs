import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,2800));
const dist = await page.evaluate(()=> document.getElementById('hero').offsetHeight - window.innerHeight);
for (const p of [0.35,0.55,0.75]) {
  await page.evaluate(y=>window.scrollTo(0,y), Math.round(dist*p));
  await new Promise(r=>setTimeout(r,900));
  await page.screenshot({path:`/vercel/sandbox/repo/test-artifacts/v3/qa-hw-desk-${Math.round(p*100)}.png`});
}
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'load', timeout: 60000 });
await page.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,50));} window.scrollTo(0,0);});
await new Promise(r=>setTimeout(r,2500));
await page.screenshot({path:'/vercel/sandbox/repo/test-artifacts/v3/qa-hw-home-390.png', fullPage:true});
await browser.close();
