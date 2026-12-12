import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/contact', { waitUntil: 'load', timeout: 60000 });
await new Promise(r=>setTimeout(r,2500));
const info = await page.evaluate(() => {
  const bg = el => el ? getComputedStyle(el).backgroundColor + ' / ' + getComputedStyle(el).backgroundImage.slice(0,60) : 'none';
  const contact = document.querySelector('.contact');
  const tab = document.querySelector('.tabbar, [class*=tab]');
  const labels = [...document.querySelectorAll('.tabbar a, [class*=tab] a, nav a')].slice(0,6).map(a=>{const r=a.getBoundingClientRect();return {t:a.textContent.trim(), x:Math.round(r.x), y:Math.round(r.y), w:Math.round(r.width), h:Math.round(r.height)}});
  const cres = document.querySelector('[class*=crescent]');
  const cr = cres?.getBoundingClientRect();
  return {
    body: bg(document.body),
    bodyColor: getComputedStyle(document.body).color,
    html: bg(document.documentElement),
    contactBg: bg(contact),
    contactRect: contact && (r=>({top:Math.round(r.top), h:Math.round(r.height)}))(contact.getBoundingClientRect()),
    labels,
    crescent: cr ? {x:Math.round(cr.x), y:Math.round(cr.y), w:Math.round(cr.width), h:Math.round(cr.height)} : null,
  };
});
console.log(JSON.stringify(info,null,1));
await page.screenshot({path:'/vercel/sandbox/repo/test-artifacts/v3/qa-contact-390-viewport.png'});
await browser.close();
