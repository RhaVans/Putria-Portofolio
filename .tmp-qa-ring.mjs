import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise(r=>setTimeout(r,700));
const s = await page.evaluate(()=>{
  const btn = document.querySelector('[data-overture] button, [data-overture] a');
  const cs = getComputedStyle(btn);
  return {tag: btn.tagName, text: btn.textContent.trim(), outline: cs.outline, outlineColor: cs.outlineColor, boxShadow: cs.boxShadow, border: cs.border, active: document.activeElement === btn, focusVisible: btn.matches(':focus-visible')};
});
console.log(JSON.stringify(s,null,1));
await browser.close();
