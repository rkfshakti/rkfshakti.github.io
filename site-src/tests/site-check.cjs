// Browser checks for the built site: layout at 10 screen sizes, demos, keyboard, reduced motion,
// no-JavaScript, accessibility and links. Needs Google Chrome. See ../../README.md to run.
// Update the expected wording here when the page text changes.
const { chromium } = require('playwright-core');
const axeSrc = require('fs').readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const URL_ = process.argv[2] || 'http://127.0.0.1:4173/';
const SIZES = [[320,640,true],[390,844,true],[768,1024,true],[820,1180,true],[1024,768,true],[1024,1366,true],[1366,1024,true],[1440,900,false],[1920,1080,false],[2560,1440,false]];
let pass = 0; const fails = [], notes = [];
const check = (ok, m) => { if (ok) pass++; else fails.push(m); };
const wait = (p, ms) => p.waitForTimeout(ms);
async function open(b, opts) {
  const ctx = await b.newContext(opts); const p = await ctx.newPage(); const errs = [], ext = [], bad = [];
  p.on('console', m => { if (['error','warning'].includes(m.type())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push(e.message));
  p.on('request', r => { const u = r.url(); if (!u.startsWith(new URL(URL_).origin) && !u.startsWith('data:')) ext.push(u); });
  p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  await p.goto(URL_, { waitUntil: 'domcontentloaded' }); await wait(p, 1500);
  return { ctx, p, errs, ext, bad };
}
const scrollAll = p => p.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } });
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const [w, h, touch] of SIZES) {
    const tag = `${w}x${h}`; const { ctx, p, errs, ext, bad } = await open(b, { viewport: { width: w, height: h }, hasTouch: touch });
    const hit = l => touch ? l.tap() : l.click();
    // break-out demo
    check(await p.$eval('.progress span', e => e.textContent.trim()) === '0 of 4 tried', `${tag} progress starts at 0`);
    await p.locator('.stage').scrollIntoViewIfNeeded(); await wait(p, 2800);
    check(await p.$eval('.progress span', e => e.textContent.trim()) === '0 of 4 tried', `${tag} auto demo does not count`);
    for (const k of ['write','home','out','net']) { await hit(p.locator(`[data-try="${k}"]`)); await wait(p, 750); }
    await wait(p, 1500);
    check((await p.innerText('.verdict')).startsWith('All four tried'), `${tag} all four tries complete`);
    check(await p.$$eval('.tries button', bs => bs.map(x => x.className).join()) === 'ok,no,no,no', `${tag} try results`);
    const orb = await p.$eval('.orb', e => e.style.left + ' ' + e.style.top); check(orb === '50% 54%' , `${tag} agent returns to rest (${orb})`);
    // terminal replay
    const rp = p.getByRole('button', { name: 'Replay Glassbox demo' }); await rp.scrollIntoViewIfNeeded(); await hit(rp); await wait(p, 3600);
    check(await p.$$eval('#work .term .ln', l => l.slice(0, 9).every(x => getComputedStyle(x).opacity === '1')), `${tag} replay ends fully visible`);
    await scrollAll(p); await wait(p, 3200);
    check(await p.$$eval('.ln', l => l.every(x => getComputedStyle(x).opacity === '1')), `${tag} every terminal line visible after scroll`);
    check(await p.$$eval('.tube i', t => t.length === 4 && t.every(x => ['none','matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(x).transform) && x.getBoundingClientRect().height > 20)), `${tag} score tubes filled`);
    check(await p.$eval('.deck', d => [...d.querySelectorAll('.back')].length === 3 && [...d.querySelectorAll('.back')].every(x => { const m = getComputedStyle(x).transform; return m !== 'none' && Math.abs(new DOMMatrix(m).b) > 0.02; }) && getComputedStyle(d.querySelector('.sticker')).opacity === '1'), `${tag} photo cards fanned out, name label shown`);
    const imgs = await p.$$eval('img', i => i.filter(x => !(x.complete && x.naturalWidth > 0)).map(x => x.src)); check(!imgs.length, `${tag} images ${imgs}`);
    // layout
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); check(over <= 0, `${tag} sideways scroll ${over}`);
    const spill = await p.evaluate(() => [...document.querySelectorAll('h1:not(.sr),h2,h3,h4,p,.term,.cert,.area,.row b,.btn,figcaption,.thing,.tries button,.tags li,.socials a,.columns span,.back,.face,.sticker,.ids span,.lab')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1 || (getComputedStyle(e).display !== 'inline' && e.scrollWidth > e.clientWidth + 2)); }).map(e => e.tagName + '.' + e.className + ' ' + e.textContent.slice(0, 20)));
    check(!spill.length, `${tag} clipped: ${spill.slice(0, 4).join(' ; ')}`);
    // blank space between blocks (the reported bug)
    const gaps = await p.evaluate(() => { const box = s => document.querySelector(s).getBoundingClientRect();
      const pairs = [['plugins -> open source band', box('#work > article:last-child').bottom, box('.clayzone').top], ['band edge -> its heading', box('.clayzone').top, box('.clayzone h2').top], ['last card -> band edge', box('.areas').bottom, box('.clayzone').bottom], ['band -> about heading', box('.clayzone').bottom, box('#about h2').top], ['about -> closing block', box('.trio').bottom, box('.finale').top], ['closing block edge -> content', box('.finale').top, Math.min(box('.finale .role').top, box('.deck').top)], ['closing block content -> its edge', Math.max(box('.finale .socials').bottom, box('.deck figcaption').bottom), box('.finale').bottom]];
      return pairs.map(([n, a, c]) => [n, Math.round(c - a)]); });
    for (const [n, g] of gaps) check(g >= 0 && g <= 140, `${tag} gap ${n} = ${g}px`);
    if (w === 1440 || w === 2560) notes.push(`${tag} gaps: ` + gaps.map(g => g[1]).join(', '));
    if (w >= 1920) { const used = await p.evaluate(() => document.querySelector('#work').getBoundingClientRect().width / innerWidth); check(used >= 0.82, `${tag} content width ${Math.round(used * 100)}%`); }
    const heads = await p.evaluate(() => [...document.querySelectorAll('.head')].map(e => { const h = e.querySelector('h2'), pp = e.querySelector('p'); return { lines: Math.round(h.getBoundingClientRect().height / parseFloat(getComputedStyle(h).lineHeight)), offset: Math.round(Math.abs(h.getBoundingClientRect().left - e.closest('section').querySelector('.head').getBoundingClientRect().left)), width: e.getBoundingClientRect().width / Math.min(document.documentElement.clientWidth, 108 * parseFloat(getComputedStyle(document.documentElement).fontSize)), para: Math.round(pp.getBoundingClientRect().height / parseFloat(getComputedStyle(pp).lineHeight)) }; }));
    check(heads.length === 3 && heads.every(x => x.offset === 0 && x.width > 0.84), `${tag} headings use the full width ${JSON.stringify(heads)}`);
    if (w >= 1024) check(heads.every(x => x.lines === 1 && x.para <= 2), `${tag} one-line headings, text in 1-2 lines ${JSON.stringify(heads.map(x => [x.lines, x.para]))}`);
    const order = await p.$$eval('#main > *', e => e.map(x => x.id || x.tagName).join(' ')); check(order === 'H1 work open-source about contact', `${tag} section order ${order}`);
    const firstTop = await p.evaluate(() => { scrollTo(0, 0); return [Math.round(document.querySelector('#work h2').getBoundingClientRect().top), innerHeight]; }); check(firstTop[0] < firstTop[1] / 2, `${tag} page opens on plugins (${firstTop})`);
    const covered = await p.evaluate(() => { const img = document.querySelector('.deck img').getBoundingClientRect(); const face = { l: img.left + img.width * 0.31, r: img.left + img.width * 0.58, t: img.top, b: img.top + img.height * 0.3 }; return ['.sticker', '.deck figcaption'].filter(s => { const r = document.querySelector(s).getBoundingClientRect(); return r.left < face.r && r.right > face.l && r.top < face.b && r.bottom > face.t; }); }); check(!covered.length, `${tag} labels cover the face: ${covered}`);
    const lead = await p.evaluate(() => ['.feature', '.flag'].map(s => { const card = document.querySelector(s); return Math.round(card.querySelector('h3').getBoundingClientRect().top - card.getBoundingClientRect().top); })); check(lead.every(d => d >= 0 && d <= 80), `${tag} blank space above plugin names ${lead}`);
    // nav anchors land below the sticky header
    for (const id of ['work','open-source','about','contact']) { await p.evaluate(() => scrollTo(0, 0)); await hit(p.locator(`.nav a[href="#${id}"]`)); await wait(p, 350);
      const r = await p.evaluate(i => { const h2 = document.querySelector(`#${i} h2`).getBoundingClientRect(), head = document.querySelector('header').getBoundingClientRect(); return { top: Math.round(h2.top), head: Math.round(head.bottom), vh: innerHeight }; }, id);
      check(r.top >= r.head - 1 && r.top < r.vh, `${tag} nav #${id} heading at ${r.top}, header ${r.head}`); }
    const hh = await p.$eval('header', e => Math.round(e.getBoundingClientRect().height)); check(hh <= 112, `${tag} header height ${hh}`);
    check(!errs.length, `${tag} console: ${errs.slice(0, 2).join(' | ').slice(0, 300)}`); check(!ext.length, `${tag} outside requests ${ext.slice(0, 3)}`); check(!bad.length, `${tag} failed requests ${bad}`);
    if (w === 1440 || w === 390) { await p.evaluate(() => scrollTo(0, 0)); await wait(p, 2500); await p.addStyleTag({ content: 'header{position:static!important}' }); await p.screenshot({ path: `v-${w}-full.png`, fullPage: true, timeout: 60000 }); notes.push(`${tag} local logos shown ${await p.$$eval('.mono img.on', i => i.length)} of 13, rows ${await p.$$eval('.area .row', i => i.length)}`); check(await p.$$eval('.mono img.on', i => i.length) === 13, `${tag} all 13 logo rows show their saved logo`); }
    if (w === 1440 || w === 390 || w === 820 || w === 2560) { await p.reload({ waitUntil: 'domcontentloaded' }); await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0); }); await wait(p, 1800); await p.screenshot({ path: `v-${w}-top.png` }); }
    if (w === 1440 || w === 390) {
      await scrollAll(p); await wait(p, 2500); await p.addScriptTag({ content: axeSrc });
      const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a','wcag2aa','wcag21aa','best-practice'] })).violations.map(x => `${x.id}(${x.nodes.length}) ${x.nodes[0].target} ${x.nodes[0].failureSummary.slice(0, 170)}`));
      check(!v.length, `${tag} accessibility: ${v.join(' ; ')}`);
    }
    await ctx.close();
  }
  // keyboard
  { const { ctx, p } = await open(b, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const total = await p.$$eval('a[href], button', e => e.length); const seen = new Set(); let noRing = [];
    for (let i = 0; i < total + 2; i++) { await p.keyboard.press('Tab'); const f = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const s = getComputedStyle(e); return { id: e.outerHTML.slice(0, 90), ring: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2 }; }); if (f) { seen.add(f.id + i); if (!f.ring) noRing.push(f.id); } }
    check(seen.size >= total, `keyboard reaches ${seen.size} of ${total}`); check(!noRing.length, `keyboard focus ring missing: ${noRing.slice(0, 3)}`);
    await p.locator('[data-try="net"]').focus(); await p.keyboard.press('Enter'); await wait(p, 200); check((await p.innerText('.verdict')).startsWith('Blocked: the network'), 'keyboard Enter runs a try');
    notes.push(`keyboard: ${total} links and buttons`); await ctx.close(); }
  // reduced motion
  for (const w of [390, 1440]) { const { ctx, p, errs } = await open(b, { viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    check(await p.$$eval('.ln', l => l.every(x => getComputedStyle(x).opacity === '1')), `reduced ${w} terminals visible at once`);
    check((await p.$$('.armed')).length === 0, `reduced ${w} nothing armed`);
    check(await p.$$eval('.tube i', t => t.every(x => getComputedStyle(x).transform === 'none')), `reduced ${w} tubes full`);
    check(await p.$eval('.deck', d => [...d.querySelectorAll('.back')].length === 3 && [...d.querySelectorAll('.back')].every(x => { const m = getComputedStyle(x).transform; return m !== 'none' && Math.abs(new DOMMatrix(m).b) > 0.02; }) && getComputedStyle(d.querySelector('.sticker')).opacity === '1'), `reduced ${w} photo cards already fanned`);
    await p.locator('.stage').scrollIntoViewIfNeeded(); await wait(p, 1500); check((await p.innerText('.verdict')).includes('waiting'), `reduced ${w} no auto demo`);
    await p.locator('[data-try="home"]').click(); await wait(p, 150); check((await p.innerText('.verdict')).startsWith('Blocked'), `reduced ${w} try answers`);
    check(!errs.length, `reduced ${w} console ${errs}`); await ctx.close(); }
  // no JavaScript
  { const { ctx, p } = await open(b, { viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const t = await p.innerText('body'); for (const s of ['Agents that act.','Ethics by design','72.1','Glassbox','Sidecar','#695','livekit/agents','mem0ai/mem0','Under review','Healthcare','NIST AI RMF','Flagship plugins available in the Marketplace','Both are listed in the official Hermes Marketplace.','Plugin Hackathon, which drew nearly 1,000 submitters.','security fixes merged into andrewyng/openworker',"Hey, I'm Shakti",'firecrawl/firecrawl','Q00/ouroboros','thomas-villani/all2md','seevee/cap_alerts','Discord:','Blocked by default']) check(t.includes(s), `no-JS shows ${s}`);
    check((await p.$$('.tries button, .ghost')).length === 0, 'no-JS hides controls that need JavaScript');
    check(await p.$$eval('.ln', l => l.every(x => getComputedStyle(x).opacity === '1')), 'no-JS terminals visible');
    check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no-JS no sideways scroll'); await ctx.close(); }
  // content and metadata
  { const { ctx, p } = await open(b, { viewport: { width: 1440, height: 900 } });
    const html = await (await p.request.get(URL_)).text();
    check(!html.includes('GenAI'), 'no "GenAI" in HTML'); check(!html.includes('Two Claude architect') && !html.includes('merged security fixes in openworker.</p>'), 'old closing headline removed');
    for (const gone of ['42001','1,500','official Hermes plugin catalog','as features','available in the Hermes Marketplace','were approved for']) check(!html.includes(gone), `removed wording: ${gone}`);
    for (const gone of ['MBA','Liverpool John Moores']) check(!html.includes(gone), `removed wording: ${gone}`);
    check((await p.title()) === 'Shakti Prasad Mohapatra | Agentic AI Architect', 'title');
    const ld = JSON.parse(await p.$eval('script[type="application/ld+json"]', s => s.textContent)); check(ld.jobTitle === 'Agentic AI Architect', 'structured data job title');
    const hrefs = await p.$$eval('a[href]', a => a.map(x => x.getAttribute('href')));
    for (const u of ['https://hermes-agent.nousresearch.com/marketplace/glassbox','https://hermes-agent.nousresearch.com/marketplace/sidecar','https://www.linkedin.com/in/oneshaktimohapatra','https://x.com/onemohapatra','https://github.com/sponsors/rkfshakti']) check(hrefs.includes(u), `link ${u}`);
    check(hrefs.filter(u => u.startsWith('mailto:rkfshakti@gmail.com')).length === 1, 'one email button');
    const inBlock = await p.$$eval('#contact a[href]', a => a.map(x => x.getAttribute('href')));
    for (const u of ['mailto:rkfshakti@gmail.com','https://www.linkedin.com/in/oneshaktimohapatra','https://github.com/rkfshakti','https://x.com/onemohapatra','https://github.com/sponsors/rkfshakti','credly.com/badges/6489c937','credly.com/badges/ad6dc6d1']) check(inBlock.some(h => h.includes(u)), `closing block has ${u}`);
    const ct = await p.innerText('#contact'); for (const t of ['rkfshakti@gmail.com','shaktiprasadmohapatra_30695','Alumni of Liverpool Business School','United Kingdom','Agents that act.','Ethics by design']) check(ct.includes(t), `closing block shows ${t}`);
    for (const u of ['firecrawl/firecrawl/pull/4067','Q00/ouroboros/pull/1748','thomas-villani/all2md/pull/187','seevee/cap_alerts/pull/60']) check(hrefs.some(h => h.endsWith(u)), `merged link ${u}`);
    check(await p.$$eval('h1', h => h.length) === 1, 'one top-level heading');
    const certs = await p.$$eval('.cert', c => c.map(x => ({ href: x.href, w: x.querySelector('img').getBoundingClientRect().width, src: x.querySelector('img').getAttribute('src') })));
    check(certs.length === 2 && certs.every(c => c.href.includes('credly.com/badges/') && c.w <= 40.5 && c.src.startsWith('/img/claude-certified-architect-')), 'two small local badge logos linking to Credly');
    check(!(await p.$('iframe')), 'no Credly frames');
    const popup = p.waitForEvent('popup'); await p.locator('.cert').first().click(); const pop = await popup; await pop.waitForURL(/credly\.com/, { timeout: 30000 }).catch(() => {}); check(pop.url().includes('6489c937'), 'badge click opens the Professional badge on Credly'); await pop.close();
    for (const f of ['og-image.png','favicon.svg','robots.txt','img/portrait-900.webp','img/portrait-520.webp','img/orgs/google.png']) check((await p.request.get(URL_ + f)).ok(), `asset ${f}`);
    await ctx.close(); }
  await b.close();
  console.log(notes.join('\n')); console.log(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`passed ${pass}   FAILED ${fails.length}`);
})();
