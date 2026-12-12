import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome', headless: true, args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
const shot = async (name, css) => {
  await page.goto('http://127.0.0.1:3000/contact', { waitUntil: 'load', timeout: 60000 });
  await new Promise(r=>setTimeout(r,1600));
  if (css) await page.addStyleTag({ content: css });
  await new Promise(r=>setTimeout(r,300));
  await page.screenshot({ path: `/vercel/sandbox/repo/test-artifacts/v3/qa-cres-${name}.png`, clip:{x:0,y:0,width:390,height:300} });
  const c = await page.evaluate(()=>{const el=document.querySelector('.contact__crescent');const cs=getComputedStyle(el);const r=el.getBoundingClientRect();return {opacity:cs.opacity, filter:cs.filter, z:cs.zIndex, rect:{x:r.x,y:r.y,w:r.width,h:r.height}, parentZ:getComputedStyle(el.parentElement).zIndex};});
  console.log(name, JSON.stringify(c));
};
await shot('nofilter', '.contact__crescent{filter:none !important}');
await shot('noblend', '.contact__crescent{opacity:1 !important; filter:none !important}');
await shot('nomask', '.crescent__disc{-webkit-mask-image:none !important; mask-image:none !important}');
await browser.close();
