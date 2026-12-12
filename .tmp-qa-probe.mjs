import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle0' });
// scroll through to trigger all reveals, then settle
await page.evaluate(async () => { for (let y=0;y<document.body.scrollHeight;y+=400){ window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60)); } window.scrollTo(0,0); });
await new Promise(r=>setTimeout(r,2500));
const res = await page.evaluate(() => {
  const els = [...document.querySelectorAll('body *')].filter(el => {
    const t = (el.textContent||'').trim();
    if (!t) return false;
    if (el.children.length) return false;
    const r = el.getBoundingClientRect();
    return r.width>0 && r.height>0;
  });
  const out = [];
  for (let i=0;i<els.length;i++) for (let j=i+1;j<els.length;j++) {
    const a=els[i].getBoundingClientRect(), b=els[j].getBoundingClientRect();
    const ox = Math.min(a.right,b.right)-Math.max(a.left,b.left);
    const oy = Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
    if (ox > 1 && oy > 1) {
      const area = ox*oy;
      const small = Math.min(a.width*a.height, b.width*b.height);
      if (area > 0.12*small) out.push({a: els[i].textContent.trim().slice(0,24), aTag: els[i].tagName, aCls: (els[i].className||'').toString().slice(0,60), b: els[j].textContent.trim().slice(0,24), bTag: els[j].tagName, bCls:(els[j].className||'').toString().slice(0,60), ox: Math.round(ox), oy: Math.round(oy)});
    }
  }
  return out.slice(0,30);
});
console.log(JSON.stringify(res, null, 1));
await page.screenshot({ path: '/vercel/sandbox/repo/test-artifacts/v3/qa-phone-390-top.png', clip: {x:0,y:0,width:390,height:844} });
await browser.close();
