import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
const routes = ['/work','/about','/contact','/work/leadership-camp-coordinator','/404'];
for (const w of [390,1440]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: w===390?844:900 });
  for (const r of routes) {
    await page.goto('http://127.0.0.1:3000'+r, { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(async()=>{ for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,50));} window.scrollTo(0,0);});
    await new Promise(r=>setTimeout(r,2200));
    const name = r.replace(/\//g,'_')||'_home';
    await page.screenshot({ path: `/vercel/sandbox/repo/test-artifacts/v3/qa${name}-${w}.png`, fullPage: true });
  }
  await page.close();
}
await browser.close();
