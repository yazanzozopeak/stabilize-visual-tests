import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch({headless:true,channel:"chrome"});
try {
  const page = await browser.newPage({viewport:{width:880,height:450}, deviceScaleFactor:1, locale:'en-US'});
  const base = new URL('./font-drift-fixture.html', import.meta.url).href;
  async function capture(url) {
    await page.goto(url);
    await page.evaluate(async()=>{await document.fonts.ready});
    const heading=page.locator('#ref');
    const height = (await heading.boundingBox()).height;
    const png = await page.screenshot({type:'png',animations:'disabled'});
    assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    return { height, png };
  }
  const a=await capture(base), b=await capture(base), c=await capture(base);
  const changed=await capture(base+'?variant=larger'), restored=await capture(base);
  assert.ok(a.png.equals(b.png) && a.png.equals(c.png), '3 stable PNGs must match');
  assert.ok(!a.png.equals(changed.png) && a.height!==changed.height, 'deliberate change must be visible');
  assert.ok(a.png.equals(restored.png), 'restoration must match');
  console.log(JSON.stringify({ chromium:browser.version(), baselineRuns:3, baselineHeight:a.height, changedHeight:changed.height, restoredHeight:restored.height, pass:true }));
} finally { await browser.close(); }
