import puppeteer from 'puppeteer-core';
const variants = {
  gpu: ['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],
  hw: ['--no-sandbox','--disable-dev-shm-usage'],
};
for (const [name, args] of Object.entries(variants)) {
  const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto('http://127.0.0.1:3000/contact', { waitUntil: 'load', timeout: 60000 });
  await new Promise(r=>setTimeout(r,1800));
  await page.screenshot({ path: `/vercel/sandbox/repo/test-artifacts/v3/qa-gpu-${name}.png`, clip:{x:0,y:0,width:390,height:300} });
  await browser.close();
  console.log('done', name);
}
