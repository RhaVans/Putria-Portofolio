import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/work', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,2200));
const out = await page.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>/^dates$/i.test(e.textContent.trim()) && !e.children.length).map(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return {tag:e.tagName, rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)], display:cs.display, vis:cs.visibility, op:cs.opacity};}));
console.log(JSON.stringify(out,null,1));
await browser.close();
