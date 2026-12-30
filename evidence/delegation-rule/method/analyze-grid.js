// Reads grid/*.json + session transcripts; writes grid-results.json (one record per run).
const fs = require('fs'), path = require('path'), os = require('os');
const G = path.join(__dirname, 'grid');
const projDir = path.join(os.homedir(), '.claude', 'projects');
const tdir = path.join(projDir, fs.readdirSync(projDir).find(d => /scratchpad-pilot-proj$/i.test(d)));
const ids = f => { const s = new Set(); for (const l of fs.readFileSync(f, 'utf8').split('\n')) { try { const o = JSON.parse(l); if (o.message && o.message.id) s.add(o.message.id); } catch {} } return s; };
function usage(file, skip = new Set()) {
  const seen = new Map(), req = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    let o; try { o = JSON.parse(line); } catch { continue; }
    if (o.type === 'assistant' && o.message && o.message.usage && !skip.has(o.message.id)) seen.set(o.message.id, o.message);
    if (o.type === 'api-request' && o.timestamp) req.push(Date.parse(o.timestamp));
  }
  const ctx = [...seen.values()].map(m => m.usage.input_tokens + (m.usage.cache_read_input_tokens || 0) + (m.usage.cache_creation_input_tokens || 0));
  const gaps = req.slice(1).map((t, i) => (t - req[i]) / 1000);
  return { model: [...seen.values()][0]?.model, turns: ctx.length, ctx, maxGap: Math.max(0, ...gaps), gaps };
}
const log = fs.readFileSync(path.join(G, 'runs.log'), 'utf8');
const secs = {}; for (const m of log.matchAll(/^(\S+) exit=0 secs=(\d+)/gm)) secs[m[1]] = +m[2];
for (const m of fs.readFileSync(path.join(__dirname, 'pilot', 'runs.log'), 'utf8').matchAll(/^arm (\w) exit=0 secs=(\d+)/gm)) secs[m[1] + '-large-r1'] = +m[2];
const out = [];
for (const f of fs.readdirSync(G).filter(f => /^[A-E]-(small|large)-r\d\.json$/.test(f)).filter(f => fs.statSync(path.join(G, f)).size > 0).sort()) {
  const id = f.slice(0, -5), [opt, size, rep] = id.split('-');
  const r = JSON.parse(fs.readFileSync(path.join(G, f), 'utf8'));
  const M = 'ABC'.includes(opt) ? 'opus' : 'sonnet';
  let skip = new Set();
  if (size === 'large') { const b = JSON.parse(fs.readFileSync(path.join(G, `base-${M}-${rep}.json`), 'utf8')); skip = ids(path.join(tdir, b.session_id + '.jsonl')); }
  const main = usage(path.join(tdir, r.session_id + '.jsonl'), skip);
  const sd = path.join(tdir, r.session_id, 'subagents');
  const subs = fs.existsSync(sd) ? fs.readdirSync(sd).filter(x => x.endsWith('.jsonl')).map(x => usage(path.join(sd, x))) : [];
  const m = log.match(new RegExp(`${id} test=(\\d+) typecheck=(\\d+) build=(\\d+)`));
  const tl = fs.readFileSync(path.join(G, `${id}-test.log`), 'utf8').match(/ℹ pass (\d+)/);
  const diff = fs.readFileSync(path.join(G, `${id}.patch`), 'utf8');
  const by = q => { const e = Object.entries(r.modelUsage).find(([n]) => n.includes(q)); return e ? { tokens: e[1].inputTokens + e[1].cacheReadInputTokens + e[1].cacheCreationInputTokens + e[1].outputTokens, output: e[1].outputTokens, cost: e[1].costUSD } : { tokens: 0, output: 0, cost: 0 }; };
  // stall = time beyond 60 s in any sub-agent gap over 120 s (main-session gaps are waits on the agent)
  const stall = subs.flatMap(s => s.gaps).filter(g => g > 120).reduce((a, g) => a + g - 60, 0) + (subs.length ? 0 : main.gaps.filter(g => g > 120).reduce((a, g) => a + g - 60, 0));
  out.push({
    id, opt, size, rep, cost: r.total_cost_usd, minutes: secs[id] / 60, cliMinutes: r.duration_ms / 60000, stallMin: stall / 60,
    opus: by('opus'), sonnet: by('sonnet'),
    ctxStart: main.ctx[0], ctxEnd: main.ctx[main.ctx.length - 1], ctxGrowth: main.ctx[main.ctx.length - 1] - main.ctx[0], mainTurns: main.turns, ctx: main.ctx,
    delegated: subs.length > 0, agents: subs.map(s => ({ model: s.model, turns: s.turns, peak: Math.max(...s.ctx) })),
    pass: m ? m.slice(1).every(x => x === '0') : null, tests: tl ? +tl[1] : null, lines: diff.split('\n').filter(l => l.startsWith('+') && !l.startsWith('+++')).length,
    estimate: opt === 'C' ? ((r.result || '').match(/[^\n]*estimat[^\n]*/i) || [null])[0] : null,
  });
}
fs.writeFileSync(path.join(__dirname, 'grid-results.json'), JSON.stringify(out));
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
for (const size of ['small', 'large']) for (const o of 'ABCDE') {
  const rs = out.filter(r => r.opt === o && r.size === size); if (!rs.length) continue;
  console.log(`${o}-${size} n=${rs.length} cost med $${med(rs.map(r => r.cost)).toFixed(2)} [${rs.map(r => r.cost.toFixed(2)).join(', ')}] min med ${med(rs.map(r => r.minutes - r.stallMin)).toFixed(1)} growth med ${Math.round(med(rs.map(r => r.ctxGrowth)) / 1000)}k start ${Math.round(med(rs.map(r => r.ctxStart)) / 1000)}k delegated ${rs.filter(r => r.delegated).length}/${rs.length} pass ${rs.filter(r => r.pass).length}/${rs.length}`);
}
