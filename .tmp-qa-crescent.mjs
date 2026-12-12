import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/contact', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,2000));
// sample pixels for the seam and background
const px = await page.evaluate(() => {
  const out = [];
  const y = [50, 100, 114, 116, 130, 200];
  return out;
});
await page.screenshot({ path: '/vercel/sandbox/repo/test-artifacts/v3/qa-contact-crescent-on.png', clip:{x:0,y:0,width:390,height:300} });
await page.addStyleTag({ content: '.contact__crescent{display:none !important}' });
await new Promise(r=>setTimeout(r,300));
await page.screenshot({ path: '/vercel/sandbox/repo/test-artifacts/v3/qa-contact-crescent-off.png', clip:{x:0,y:0,width:390,height:300} });
const bg = await page.evaluate(() => {
  const cs = getComputedStyle(document.querySelector('.contact'));
  const b4 = getComputedStyle(document.querySelector('.contact'), '::before');
  const b = getComputedStyle(document.body, '::before');
  return {contact: [cs.background, cs.backgroundColor], before: [b4.content, b4.background.slice(0,120)], bodyBefore: [b.content, b.background.slice(0,120), b.position, b.inset]};
});
console.log(JSON.stringify(bg,null,1));
await browser.close();
