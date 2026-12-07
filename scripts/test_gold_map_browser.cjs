const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright-core');

// Use synthetic missions and serve only requested public map assets in memory.
(async () => {
  const browser = await chromium.launch({channel:'msedge', headless:true});
  try {
    for (const width of [1280, 390]) {
      const page = await browser.newPage({viewport:{width,height:850}, isMobile:width<500, hasTouch:width<500});
      let scenario = 'partial';
      const errors = [];
      page.on('pageerror', e=>errors.push(e.message));
      await page.route('**/*', async route => {
        const url=new URL(route.request().url());
        if(url.hostname!=='map.test')return route.abort();
        const file=url.pathname.slice(1)||'index.html';
        if(file.endsWith('gold-spec-ops.json')){
          if(scenario==='missing')return route.fulfill({status:404,body:''});
          const mission={rarity:'gold',x:250,y:350};
          const feed={schema:2,server:'125',coverage:'partial',scan_started_at_utc:'2025-01-02T03:04:05Z',scan_finished_at_utc:'2025-01-02T03:06:00Z',missions:[mission,mission]};
          if(scenario==='reversed')feed.scan_finished_at_utc='2025-01-01T00:00:00Z';
          if(scenario==='malformed')feed.missions[0]={rarity:'silver',x:20,y:20};
          return route.fulfill({json:feed});
        }
        const allowed=/^(index\.html|[a-z-]+\.js|data\/servers\.json|data\/servers\/\d+\/world-players\.csv)$/;
        if(!allowed.test(file))return route.fulfill({status:404,body:''});
        return route.fulfill({body:await fs.readFile(path.resolve(file)),contentType:file.endsWith('.js')?'text/javascript':file.endsWith('.html')?'text/html':file.endsWith('.json')?'application/json':'text/csv'});
      });
      await page.goto('http://map.test/');
      await page.waitForFunction(()=>players.length>0);
      assert(await page.locator('#showPlayers').isChecked());
      assert(!await page.locator('#showGold').isChecked());
      await page.locator('#showGold').check();
      await page.waitForFunction(()=>goldPoints.length===1);
      assert.match(await page.locator('#goldStatus').innerText(),/partial coverage.*Stale.*scan window.*03:04:05Z.*03:06:00Z/);
      assert.match(page.url(),/players%2Cgold/);
      // Overlap a player with the mission to exercise both selections.
      await page.evaluate(()=>{
        filtered=[{...players[0],...goldPoints[0]}];draw();
        Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copied=text}});
      });
      await page.locator('#map').scrollIntoViewIfNeeded();
      const pin=await page.evaluate(()=>{
        const q=project(goldPoints[0]),r=canvas.getBoundingClientRect();
        return {x:r.left+q.x,y:r.top+q.y};
      });
      if(width<500)await page.touchscreen.tap(pin.x,pin.y);
      else await page.mouse.click(pin.x,pin.y);
      assert.equal(await page.locator('#goldCoords').innerText(),'S125 X:250 Y:350');
      assert(await page.locator('#goldPlayer').isVisible());
      await page.locator('#goldCopy button').click();
      assert.equal(await page.evaluate(()=>window.copied),'Gold Spec Ops [S:125 X:250 Y:350]');
      await page.locator('#goldPlayer').click();
      assert(await page.locator('#detail').isVisible());
      assert(!await page.locator('#goldDialog').isVisible());
      await page.locator('#goldList summary').click();
      await page.locator('#goldList button').focus();
      await page.keyboard.press('Enter');
      assert(await page.locator('#goldDialog').isVisible());
      await page.keyboard.press('Escape');
      assert(!await page.locator('#goldDialog').isVisible());
      await page.locator('#goldList button').click();
      await page.locator('#goldClose').click();
      await page.locator('#goldList summary').click();
      await page.locator('#showPlayers').uncheck();
      await page.waitForFunction(()=>goldPoints.length===1);
      assert.equal(await page.locator('#search').isVisible(),false);
      assert.equal(await page.evaluate(()=>nearest(100,100)),null);
      assert.match(page.url(),/layers=gold/);
      await page.reload();
      await page.waitForFunction(()=>goldPoints.length===1);
      assert(!await page.locator('#showPlayers').isChecked());
      assert.equal(await page.locator('#goldList li').count(),1);
      assert(await page.evaluate(()=>{const p=project(goldPoints[0]);const rgb=ctx.getImageData(p.x*devicePixelRatio,p.y*devicePixelRatio,1,1).data;return rgb[0]===255&&rgb[1]===209;}));
      await page.locator('#showGold').uncheck();
      assert.match(page.url(),/layers=none/);
      assert.match(await page.locator('#goldStatus').innerText(),/Select a layer/);
      scenario='malformed';
      await page.locator('#showGold').check();
      await page.waitForFunction(()=>document.querySelector('#goldStatus').textContent.includes('invalid'));
      assert.equal(await page.evaluate(()=>goldPoints.length),0);
      await page.locator('#showGold').uncheck();
      scenario='reversed';
      await page.locator('#showGold').check();
      await page.waitForFunction(()=>document.querySelector('#goldStatus').textContent.includes('invalid'));
      assert.equal(await page.evaluate(()=>goldPoints.length),0);
      scenario='missing';
      await page.locator('#serverFilter').selectOption('115');
      await page.waitForFunction(()=>document.querySelector('#goldStatus').textContent.includes('S115 · No published'));
      assert.match(page.url(),/server=115/);
      await page.locator('#showPlayers').check();
      await page.locator('#showGold').uncheck();
      await page.waitForFunction(()=>players.length>0 && players[0].server==='115');
      assert(await page.locator('#search').isVisible());
      assert.deepEqual(errors,[]);
      console.log(width+'px: four layer combinations, marker, deep link, stale/partial, invalid and missing feeds, and server switching passed');
      await page.close();
    }
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
