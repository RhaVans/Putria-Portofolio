import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,2500));
await page.evaluate(()=>window.scrollTo(0, 4430 + 3376*0.55 - 422));
await new Promise(r=>setTimeout(r,1200));
const r = await page.evaluate(()=>{
  const g = s => { const e=document.querySelector(s); if(!e) return null; const b=e.getBoundingClientRect(); return {x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)}; };
  const panel = document.querySelector('[data-chapter="how"]');
  const cs = panel && getComputedStyle(panel);
  return {eyebrow: g('.how__eyebrow, [class*=how] p'), nav: g('[data-nav]'), panelTop: g('[data-chapter="how"]'), pad: cs && cs.paddingTop, innerPad: panel && getComputedStyle(panel.querySelector('*')).paddingTop};
});
console.log(JSON.stringify(r,null,1));
await browser.close();
