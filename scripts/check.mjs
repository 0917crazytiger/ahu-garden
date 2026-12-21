import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const cache = resolve(root, 'node_modules', '.cache');
mkdirSync(cache, {recursive: true});
const tmp = mkdtempSync(join(cache, 'garden-test-'));
const read = file => readFileSync(join(tmp, file), 'utf8');
function put(file, contents) {
  const path = join(tmp, file);
  mkdirSync(dirname(path), {recursive:true});
  writeFileSync(path, contents);
}
function build(prefix = '/', error = null, offline = false) {
  const run = spawnSync(process.execPath, ['scripts/build.mjs', ...(offline ? ['--offline'] : [])], {
    cwd: tmp, encoding: 'utf8', env: {...process.env, SITE_URL: 'https://example.github.io' + prefix}
  });
  const log = run.stdout + run.stderr;
  if (error) {
    assert.notEqual(run.status, 0, 'Expected build error: ' + error);
    assert.match(log, error);
    return;
  }
  assert.equal(run.status, 0, log);
  const dir = offline ? 'preview' : '_site';
  const html = readdirSync(join(tmp,dir), {recursive:true}).filter(x=>x.endsWith('.html'));
  for (const file of html) {
    const text = read(join(dir,file));
    for (const [, ref] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:[a-z]+:|#|\/\/)/i.test(ref)) continue;
      const target = decodeURIComponent(ref.split(/[?#]/)[0]);
      if (offline) {
        assert(!target.startsWith('/'), file+' offline: '+ref);
        assert(existsSync(join(tmp,dir,dirname(file),target)), file+' missing '+ref);
      } else {
        assert(target.startsWith(prefix), file+' prefix: '+ref);
        const out = join(tmp,dir,target.slice(prefix.length),target.endsWith('/')?'index.html':'');
        assert(existsSync(out), file+' missing '+ref);
      }
    }
  }
  console.log('Checked',html.length,'pages:',offline?'offline':prefix);
}
try {
  for (const name of ['package.json','eleventy.config.js','scripts/build.mjs','content','assets']) {
    cpSync(join(root,name), join(tmp,name), {recursive:true,filter: path => !/(^|[\\/])(private|drafts|\.obsidian|\.trash)([\\/]|$)/.test(path.slice(root.length))});
  }
  build();
  build('/ahu-garden/');
  build('/ahu-garden/', null, true);
  const article = 'content/notes/test-lesson.md';
  const sample = (meta, title = 'Test lesson') => '---\ntitle: '+title+'\ndescription: test\n'+meta+'\n---\nSample.\n';
  put('content/works/test-plant/index.md', sample('date: 2025-01-01','Test plant'));
  put(article, sample('date: 2025-01-02\nwork: test-plant\nupdated: 2025-02-20', 'Earlier lesson'));
  put('content/notes/test-second.md',sample('date: 2025-01-04\nwork: test-plant','Later lesson'));
  put('content/notes/test-independent.md',sample('date: 2025-01-05','Independent note'));
  put('content/drafts/secret.md', 'NEVER_PUBLISH');
  build('/demo/');
  const project = read('_site/works/test-plant/index.html').split('</main>')[0];
  assert(project.includes('Earlier lesson') && project.includes('Later lesson'));
  assert(project.indexOf('Later lesson') < project.indexOf('Earlier lesson'));
  assert(!project.includes('Independent note') && !project.includes('class="buttons channels"'));
  assert(read('_site/notes/test-lesson/index.html').includes('href="/demo/works/test-plant/"'));
  assert(!existsSync(join(tmp,'_site/drafts/secret/index.html')));
  for (const [meta, error] of [
    ['work: test-plant', /首发日期/],
    ['date: 2025-03-05\ncreated: 2025-03-06', /创建日期不能晚于/],
    ['date: 2025-03-05\nupdated: 2025-03-04', /更新日期不能早于/],
    ['date: 2025-03-05\nwork: missing-test-plant', /找不到对应作品/],
    ['date: 2025-03-05\ndraft: true', /请把草稿移到/]
  ]) {
    put(article, sample(meta));
    build('/', error);
  }
  console.log('Relations, ordering, missing metadata, invalid dates and draft guards OK.');
} finally {
  if (dirname(tmp) === cache && tmp.startsWith(join(cache,'garden-test-'))) rmSync(tmp, {recursive:true,force:true});
}
