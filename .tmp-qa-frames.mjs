import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
for (const [w,h,tag] of [[390,844,'phone'],[1440,900,'desk']]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h });
  await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle0' });
  await new Promise(r=>setTimeout(r,3000));
  const dist = await page.evaluate(()=> document.getElementById('hero').offsetHeight - window.innerHeight);
  const steps = [0.15,0.35,0.55,0.75,0.92];
  for (const p of steps) {
    await page.evaluate(y=>window.scrollTo(0,y), Math.round(dist*p));
    await new Promise(r=>setTimeout(r,900));
    await page.screenshot({path:`/vercel/sandbox/repo/test-artifacts/v3/qa-${tag}-hero-${Math.round(p*100)}.png`});
  }
  console.log(tag, 'dist', dist);
  await page.close();
}
await browser.close();
