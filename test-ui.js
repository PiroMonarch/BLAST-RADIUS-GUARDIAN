import puppeteer from "puppeteer";

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.toString()));
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'screenshot.png' });
  
  // click deploy
  const btns = await page.$$('button');
  for (let btn of btns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('Deploy')) {
      await btn.click();
      break;
    }
  }
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'screenshot-dash.png' });
  await browser.close();
})();
