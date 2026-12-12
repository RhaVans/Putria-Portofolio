import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise(r=>setTimeout(r,300));
const info = await page.evaluate(()=>{
  const el = document.querySelector('[data-overture]');
  if (!el) return 'no overture element';
  const cs = getComputedStyle(el);
  const inner = el.querySelector('.overture__inner');
  const name = el.querySelector('.overture__name');
  return {cls: document.documentElement.className, opacity: cs.opacity, visibility: cs.visibility, display: cs.display, clipPath: cs.clipPath, zIndex: cs.zIndex, bg: cs.backgroundColor, innerVis: inner && getComputedStyle(inner).visibility, innerOpacity: inner && getComputedStyle(inner).opacity, nameRect: name && (r=>({x:r.x,y:r.y,w:r.width,h:r.height}))(name.getBoundingClientRect()), nameColor: name && getComputedStyle(name).color};
});
console.log(JSON.stringify(info,null,1));
await page.screenshot({path:'/vercel/sandbox/repo/test-artifacts/v3/qa-intro-probe.png'});
await browser.close();
