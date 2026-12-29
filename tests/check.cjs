// Usage: node tests/check.cjs (Node 20+ and Playwright with Chromium and WebKit)
const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const v1 = require('./figure-v1.json');
const url = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

async function download(page, selector) {
  const pending = page.waitForEvent('download');
  await page.locator(selector).click();
  const file = await pending;
  assert.equal(file.suggestedFilename(), 'rendering-as-audit-v2.json');
  const contents = await fs.readFile(await file.path(), 'utf8');
  await file.delete();
  return contents;
}

// Each fault affects only an in-memory copy, just before the initial checks.
async function verifyFailures(browser) {
  const html = await fs.readFile(new URL(url), 'utf8');
  const start = 'const checks = checkDisplay();';
  assert.ok(html.includes(start));
  const faults = {
    rows: "document.querySelector('.score').dataset.id = 'eg-1'",
    scores: "document.querySelector('.bar').style.width = '5%'",
    totals: "document.querySelector('#totals .eg').textContent = '0.60'",
    sources: "COMPONENTS[0].rw.sources = []",
    protocol: "COMPONENTS[8].eg.assessment.allocationResolvable = true",
    forecast: "$('scheduled').dateTime = '2027-09-12'"
  };
  for (const [id, fault] of Object.entries(faults)) {
    const page = await browser.newPage();
    await page.setContent(html.replace(start, () => fault + ';\n' + start));
    assert.deepEqual(await page.locator('#check-list li').evaluateAll(
      items => items.map(item => item.classList.contains('failed'))),
      Object.keys(faults).map(key => key === id), id);
    assert.equal(await page.locator('#check-count').innerText(), '5/6 checks passed');
    assert.ok(await page.locator('#error').isVisible());
    assert.equal(await page.locator('.download[href], .download:visible').count(), 0);
    assert.equal(await page.locator('#preview').textContent(), '');
    await page.close();
  }
}

async function verify(engine) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ viewport: {width: 1360, height: 900} });
    const errors = [];
    page.setDefaultTimeout(4000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (!/^(file|blob):/.test(r.url())) errors.push(r.url()); });
    await page.goto(url);
    const scores = page.locator('.score');
    const text = sel => page.locator(sel).innerText();
    const filter = (id, value) => page.selectOption('#' + id, value);
    const reset = () => page.locator('button[type=reset]').click();

    assert.equal(await text('#check-count'), '6/6 checks passed');
    assert.equal(await page.locator('#check-list li').count(), 6);
    assert.ok(await page.locator('#error').isHidden());
    const preview = await page.locator('#preview').textContent();
    assert.equal(await download(page, '.actions .download'), preview);
    const exported = JSON.parse(preview);
    assert.equal(exported.schemaVersion, 2);
    assert.deepEqual(exported.paper, {doi:'10.2139/ssrn.6612663', figure:1});
    assert.deepEqual(exported.kappa, {rw:0.58, eg:0.61, egyptMinusRwanda:0.03});
    assert.deepEqual(exported.protocol.whenAll,
      {dominantInstitution:true, mergedFunctions:true, allocationResolvable:false});
    assert.deepEqual(exported.prediction, {
      id:'E-1', case:'eg', claim:'Sisi completes the 2024–2030 term.',
      probabilityPercent:[80,88], reportedSeal:'2024-09-12', sealIndependentlyVerified:false,
      disconfirmation:['Sisi incapacity + disputed succession', 'regime change', 'forced transition before term completion'],
      cadence:'Annual', reviewTrigger:'any disconfirming event',
      scheduledReviewInOriginal:'2026-09-12', reviewResult:null, outcome:'unassessed'
    });
    assert.equal(await text('#seal'), '12 September 2024');
    assert.equal(await text('#scheduled'), '12 September 2026');
    assert.deepEqual(exported.initialDisplayChecks.filter(c => c.passed).map(c => c.id),
      ['rows','scores','totals','sources','protocol','forecast']);
    assert.equal(exported.components.length, 9);

    // Compare every cell with the public v1 fixture, including its attribution.
    assert.equal(await scores.count(), 18);
    assert.deepEqual(await page.locator('tfoot td').allTextContents(), ['0.58', '0.61']);
    assert.match(await text('#gap'), /\+0.03.*Line 9: \+0.07.*-0.04/);
    const data = await page.evaluate(() => COMPONENTS);
    for (const [i, row] of v1.entries()) {
      const saved = exported.components[i];
      assert.equal(saved.n, row.n);
      assert.equal(saved.name, row.name);
      assert.equal(saved.egyptMinusRwanda, Math.round(100 * (row.eg.v - row.rw.v)) / 100);
      assert.equal(data[i].n, row.n);
      assert.equal(data[i].name, row.name);
      for (const k of ['rw','eg']) {
        const original = row[k];
        assert.deepEqual(saved[k], {
          score:original.v, confidence:original.conf, sources:original.sources,
          assessment:original.flag ? exported.protocol.whenAll : null,
          rationale:original.flagReason ?? null, protocolResult:original.flag ? 'mu' : 'unknown'
        });
        const current = data[i][k];
        assert.equal(current.v, original.v);
        assert.equal(current.conf, original.conf);
        assert.deepEqual(current.sources, original.sources);
        assert.equal(current.rationale, original.flagReason);
        assert.equal('flag' in current, false);
        const button = page.locator('[data-id="' + k + '-' + row.n + '"]');
        assert.equal(await button.locator('strong').textContent(), original.flag ? '†' : '');
        assert.equal(await button.locator('.dots').innerText(), '●'.repeat(original.conf) + '○'.repeat(3-original.conf));
        await button.click();
        assert.equal(await text('#record h3'), row.name);
        assert.ok((await text('#record')).includes(original.v.toFixed(2)));
        assert.deepEqual(await page.locator('#record > ul li').allTextContents(), original.sources);
        assert.ok((await text('#record .rule')).includes(original.flagReason || 'No protocol assessment'));
      }
    }

    // Synthetic perturbations live only in browser memory, never in the case data.
    const probes = await page.evaluate(() => {
      const inputs = [];
      for (const a of [true,false,undefined]) for (const b of [true,false,undefined])
        for (const c of [false,true,undefined]) {
          inputs.push(evaluateMU({dominantInstitution:a, mergedFunctions:b, allocationResolvable:c}));
        }
      const changed = structuredClone(COMPONENTS);
      changed[8].eg.v = 0.19;
      changed[8].eg.assessment.allocationResolvable = true;
      const raises = f => { try { f(); return false; } catch { return true; } };
      return { inputs, updated:composite(changed,'eg'), removed:!cell(changed[8],'eg').includes('†'),
        incomplete:raises(() => composite(changed.slice(1),'eg')),
        invalid:[null,undefined,NaN,Infinity,-0.01,0.123].every(v => raises(() => units(v))),
        missing:evaluateMU(null), malformed:evaluateMU({dominantInstitution:1,mergedFunctions:true,allocationResolvable:false}) };
    });
    assert.equal(probes.inputs[0], 'mu');
    assert.equal(probes.inputs.filter(v => v === 'mu').length,1);
    assert.equal(probes.inputs.filter(v => v === 'clear').length,7);
    assert.equal(probes.inputs.filter(v => v === 'unknown').length,19);
    assert.deepEqual([probes.updated,probes.removed,probes.incomplete,probes.invalid,probes.missing,probes.malformed],
      [62,true,true,true,'unknown','unknown']);

    await page.locator('[data-id="rw-3"] .dots').hover();
    assert.equal(await text('#record h3'), 'Class legibility');
    await page.focus('[data-id="eg-6"]');
    await page.keyboard.press('Enter');
    assert.match(await text('#record'), /Mada Masr/);
    for (const [choice, lines] of [['1',4],['-1',2],['0',3]]) {
      await filter('difference', choice);
      assert.equal(await scores.count(), lines*2);
    }
    await filter('cases','rw');
    assert.equal(await scores.count(), 9);
    assert.ok(await page.locator('#difference').isDisabled());
    await filter('confidence','2');
    assert.equal(await scores.count(),2);
    await filter('protocol','mu');
    assert.equal(await scores.count(),1);
    assert.equal(await text('tfoot td'),'0.58');
    await filter('confidence','1');
    assert.equal(await scores.count(),0);
    assert.match(await text('#record'),/No matching/);
    await reset();
    assert.equal(await scores.count(),18);
    await filter('protocol','unknown');
    assert.equal(await scores.count(),16);
    await reset();
    assert.equal(await page.locator('.scope-note').count(),2);
    await filter('cases','edge');
    assert.equal(await scores.count(),0);
    assert.equal(await page.locator('tfoot td').count(),0);
    await filter('note-rw','edge');
    assert.equal(await scores.count(),9);
    assert.equal(await text('tfoot td'),'0.58');
    assert.match(await text('.scope-note'),/scope unclassified.*Your note: Boundary/s);
    await filter('note-eg','inside');
    await filter('cases','inside');
    assert.equal(await text('tfoot td'),'0.61');
    assert.equal(await download(page, '#export .download'), preview);
    assert.equal(await page.locator('#preview').textContent(), preview);
    await reset();
    assert.equal(await page.locator('.review-note').count(),2);
    assert.deepEqual(await page.evaluate(() => COMPONENTS),data);
    await page.reload();
    assert.equal(await page.locator('.review-note').count(),0);
    assert.equal(await scores.count(),18);
    assert.match(await text('#prediction'),/Outcome unassessed/);
    assert.doesNotMatch(await text('#prediction'),/Active|Next scheduled/);
    await page.locator('#export summary').click();
    assert.ok(await page.locator('#preview').isVisible());
    for (const width of [1440,1151,1024,981,800,721,680,390,320]) {
      await page.setViewportSize({width,height:800});
      const issues = await page.evaluate(() => {
        const errors = [];
        if (document.documentElement.scrollWidth > innerWidth) errors.push('page');
        for (const el of document.querySelectorAll('th,td,.score,.score span,.score b,#record,.legend,#filters,#checks,#preview,.actions,.download')) {
          if (el.clientWidth && el.scrollWidth > el.clientWidth + 1) errors.push(el.outerHTML.slice(0,70));
        }
        return errors;
      });
      assert.deepEqual(issues, [], 'overflow at ' + width + ': '+issues);
    }
    await page.locator('[data-id="rw-9"]').click();
    assert.ok(await page.locator('dialog').isVisible());
    assert.match(await text('#detail'),/Crystal Ventures/);
    await page.keyboard.press('Escape');
    assert.ok(!await page.locator('dialog').isVisible());
    await page.locator('[data-id="eg-9"]').click();
    await page.locator('dialog button').click();
    assert.ok(!await page.locator('dialog').isVisible());
    const touch = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
    await touch.goto(url);
    await touch.locator('[data-id="eg-9"]').tap();
    assert.match(await touch.locator('#detail').innerText(),/military-economic conglomerate/);
    await touch.locator('dialog button').tap();
    assert.ok(!await touch.locator('dialog').isVisible());
    await touch.close();
    assert.deepEqual(errors, []);
    await verifyFailures(browser);
    console.log(engine.name(), 'OK: 18 records, rule inputs, totals, filters, keyboard, dialog, nine widths, offline, both downloads, six failure cases');
  } finally { await browser.close(); }
}

(async () => {
  for (const engine of [chromium,webkit]) await verify(engine);
})().catch(err => { console.error(err); process.exitCode = 1; });
