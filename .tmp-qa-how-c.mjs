import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,2500));
await page.evaluate(y=>window.scrollTo(0,y), 4861 + 3600*0.5 - 450);
await new Promise(r=>setTimeout(r,1200));
const out = await page.evaluate(() => {
  const items = [...document.querySelectorAll('.how li, [class*=how] li, [data-how-item]')];
  return items.map(el => {
    const cs = getComputedStyle(el);
    const txt = el.textContent.trim().slice(0,30);
    const inner = el.querySelector('*');
    return {txt, color: cs.color, opacity: cs.opacity, filter: cs.filter, cls: el.className, innerColor: inner?getComputedStyle(inner).color:null, innerOpacity: inner?getComputedStyle(inner).opacity:null};
  });
});
console.log(JSON.stringify(out,null,1));
await browser.close();
