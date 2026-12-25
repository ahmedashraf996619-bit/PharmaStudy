const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = new Map([
  ['/', ['index.html','text/html']], ['/index.html',['index.html','text/html']],
  ['/styles.css',['styles.css','text/css']], ['/app.js',['app.js','text/javascript']],
  ['/data.js',['data.js','text/javascript']], ['/hero-art.svg',['hero-art.svg','image/svg+xml']],
  ['/favicon.svg',['favicon.svg','image/svg+xml']]
]);
const server = http.createServer((req, res) => {
  const file = files.get(req.url.split('?')[0]);
  if (!file) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'Content-Type':file[1] + '; charset=utf-8'});
  fs.createReadStream(path.join(root,file[0])).pipe(res);
});
const chromePaths = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);
const executablePath = chromePaths.find(p => fs.existsSync(p));
const results = [];
async function test(name, fn) {
  try { await fn(); results.push({name, status:'pass'}); console.log('PASS', name); }
  catch (e) { results.push({name, status:'fail', error:e.message}); console.error('FAIL', name, e.message); }
}
async function run() {
  if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome or Edge executable.');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({executablePath, headless:true});
  const browserVersion = browser.version();
  const context = await browser.newContext({viewport:{width:1440,height:900}});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const go = async name => {
    await page.locator('#navigation a[href="#' + name + '"]').click();
    await page.waitForFunction(n => location.hash === '#' + n &&
      document.querySelector('#navigation a[href="#' + n + '"]')?.getAttribute('aria-current') === 'page', name);
  };
  const shotDir = path.join(root,'docs','screenshots');
  fs.mkdirSync(shotDir,{recursive:true});
  await test('Home and navigation', async () => {
    await page.goto(base);
    assert.equal(await page.locator('h1').innerText(),'Study drugs with clarity.');
    assert.equal(await page.locator('#navigation a').count(),6);
    assert.equal(await page.locator('.stat-card').count(),3);
    await page.screenshot({path:path.join(shotDir,'desktop-home.png'),fullPage:true});
    for (const name of ['library','flashcards','quiz','progress','about','home']) {
      await go(name); assert.equal(await page.locator('#navigation [aria-current="page"]').count(),1);
    }
  });
  await test('Drug data and question structure', async () => {
    const data = await page.evaluate(() => ({
      drugs:DRUGS.length, questions:QUESTIONS.length,
      valid:DRUGS.every(d => d.name && d.classification && d.uses && d.mechanism && d.effects &&
        d.source.startsWith('https://medlineplus.gov/')),
      unique: new Set(DRUGS.map(d => d.name)).size,
      options:QUESTIONS.every(q => q.options.length === 4 && new Set(q.options).size === 4 &&
        q.options[q.correctIndex] === q.answer && q.explanation)
    }));
    assert.ok(data.drugs >= 20 && data.unique === data.drugs && data.valid);
    assert.ok(data.questions >= 30 && data.options);
  });
  await test('Overview quick links and profile preview', async () => {
    await go('home');
    await page.getByRole('link',{name:'Study flashcards'}).click();
    await page.waitForSelector('.flashcard');
    await go('home');
    await page.getByRole('link',{name:'Browse library'}).first().click();
    await page.waitForSelector('#drug-search');
    await go('home');
    await page.locator('.preview-item').first().click();
    assert.ok(await page.locator('dialog').isVisible());
    await page.getByRole('button',{name:'Close profile'}).click();
    await page.getByRole('link',{name:'View progress'}).click();
    await page.waitForSelector('.progress-panel');
  });
  await test('Library search, category and empty state', async () => {
    await go('library');
    assert.equal(await page.locator('.drug-card').count(),24);
    await page.screenshot({path:path.join(shotDir,'desktop-library.png')});
    await page.locator('#drug-search').fill('metformin');
    assert.equal(await page.locator('.drug-card').count(),1);
    await page.locator('#category').selectOption('Cardiovascular');
    assert.equal(await page.locator('.drug-card').count(),0);
    assert.ok(await page.getByText('No matching profiles.').isVisible());
    await page.locator('#drug-search').fill('');
    assert.equal(await page.locator('.drug-card').count(),6);
    await page.locator('#category').selectOption('');
  });
  await test('Drug profile and reference links', async () => {
    await page.locator('.drug-card button').first().click();
    assert.ok(await page.locator('dialog').isVisible());
    assert.ok(await page.getByText('Mechanism of action',{exact:true}).isVisible());
    assert.ok((await page.locator('dialog a').first().getAttribute('href')).includes('medlineplus.gov'));
    await page.getByRole('button',{name:'Close profile'}).click();
    assert.equal(await page.locator('dialog').isVisible(),false);
    await page.locator('.drug-card button').nth(1).click();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog').isVisible(),false);
  });
  await test('Flashcard flip, navigation and status persistence', async () => {
    await go('flashcards');
    assert.ok(await page.getByRole('button',{name:'Previous'}).isDisabled());
    await page.getByRole('button',{name:'Flip flashcard'}).click();
    assert.equal(await page.getByRole('button',{name:'Flip flashcard'}).getAttribute('aria-pressed'),'true');
    await page.waitForTimeout(500);
    await page.screenshot({path:path.join(shotDir,'desktop-flashcard.png')});
    await page.getByRole('button',{name:'Mark learned'}).click();
    for (let i=0;i<23;i++) await page.getByRole('button',{name:'Next',exact:true}).click();
    assert.ok(await page.getByRole('button',{name:'Next',exact:true}).isDisabled());
    await page.getByRole('button',{name:'Previous'}).click();
    await page.evaluate(() => { const p=JSON.parse(localStorage.getItem('pharmastudy.progress.v1')); p.cardIndex=0; localStorage.setItem('pharmastudy.progress.v1',JSON.stringify(p)); });
    await page.reload();
    await page.getByRole('button',{name:'Next',exact:true}).click();
    await page.getByRole('button',{name:'Needs review'}).click();
    await page.getByRole('button',{name:'Previous'}).click();
    await page.reload();
    assert.ok(await page.locator('.panel-meta').getByText('Learned',{exact:true}).isVisible());
    await page.getByRole('button',{name:'Needs review'}).click();
    assert.ok(await page.locator('.panel-meta').getByText('Needs review',{exact:true}).isVisible());
    await page.getByRole('button',{name:'Mark learned'}).click();
  });
  await test('Quiz answers, explanations and 29/30 scoring', async () => {
    await go('quiz');
    for (let i=0;i<30;i++) {
      const correct = await page.evaluate(i => QUESTIONS[i].correctIndex,i);
      await page.locator('.quiz-option').nth(i === 0 ? (correct+1)%4 : correct).click();
      assert.ok(await page.locator('#feedback').isVisible());
      assert.equal(await page.locator('.quiz-option.correct').count(),1);
      if (i === 0) await page.screenshot({path:path.join(shotDir,'desktop-quiz.png')});
      await page.locator('[data-action="next-question"]').click();
    }
    assert.ok(await page.getByText('97%',{exact:true}).isVisible());
    assert.ok(await page.getByText('29 correct out of 30 questions.').isVisible());
  });
  await test('Restart, perfect score and best score', async () => {
    await page.getByRole('button',{name:'Restart quiz'}).click();
    for (let i=0;i<30;i++) {
      const correct = await page.evaluate(i => QUESTIONS[i].correctIndex,i);
      await page.locator('.quiz-option').nth(correct).click();
      await page.locator('[data-action="next-question"]').click();
    }
    assert.ok(await page.getByText('100%',{exact:true}).isVisible());
    await page.getByRole('link',{name:'View progress'}).click();
    await page.waitForSelector('.history-row');
    assert.equal(await page.locator('.history-row').count(),2);
    await page.screenshot({path:path.join(shotDir,'desktop-progress.png')});
    assert.ok(await page.getByText('100%',{exact:true}).count() >= 1);
    await page.reload();
    assert.equal(await page.locator('.history-row').count(),2);
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('pharmastudy.progress.v1')));
    assert.deepEqual(saved.learned,[0]); assert.deepEqual(saved.review,[1]);
    assert.deepEqual(saved.results.map(r => r.correct),[29,30]);
  });
  await test('Mobile menu and responsive layout', async () => {
    const mobile = await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
    const p = await mobile.newPage();
    await p.goto(base);
    await p.screenshot({path:path.join(shotDir,'mobile-home.png'),fullPage:true});
    await p.getByRole('button',{name:'Open navigation'}).click();
    await p.locator('#navigation a[href="#library"]').click();
    await p.waitForSelector('#drug-search');
    assert.equal(await p.locator('#menu-toggle').getAttribute('aria-expanded'),'false');
    await p.locator('#drug-search').fill('ibuprofen');
    assert.equal(await p.locator('.drug-card').count(),1);
    await p.getByRole('button',{name:'Open navigation'}).click();
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('#menu-toggle').getAttribute('aria-expanded'),'false');
    for (const width of [390,768,1024,1440]) {
      await p.setViewportSize({width,height:844});
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow at '+width);
      if (width === 768) {
        await p.goto(base);
        await p.screenshot({path:path.join(shotDir,'tablet-home.png')});
      }
    }
    await mobile.close();
  });
  await test('Browser console and runtime errors', async () => assert.deepEqual(errors,[]));
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  const report = {date:new Date().toISOString(), browser:'Chromium '+browserVersion+' via Playwright Core', results};
  fs.writeFileSync(path.join(root,'docs','test-results.json'),JSON.stringify(report,null,2)+'\n');
  if (results.some(r => r.status === 'fail')) process.exitCode = 1;
}
run().catch(e => { console.error(e); server.close(); process.exitCode = 1; });
