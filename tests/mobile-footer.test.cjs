'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/index.template.html'),'utf8');
const config=require('../app.config.json');

test('the release marker is in the informational footer, separate from navigation and Help',()=>{
  const footer=source.match(/<footer data-bk-footer>[\s\S]*?<\/footer>/g);
  assert.equal(footer?.length,1);
  assert.ok(footer[0].includes('id="versionBadge">v'+config.version+'</span>'));
  assert.ok(footer[0].includes('MIT License') || footer[0].includes('<!--BK:LICENSE-->'));
  assert.doesNotMatch(footer[0],/<nav|<dialog/);
  assert.ok(source.includes('@media (max-width:600px), (max-height:520px) and (pointer:coarse) { body > footer { display: none; } }'));
});

test('the footer identifies the main license', () => {
  const dir = require('node:path').join(__dirname, '..');
  const read = f => require('node:fs').readFileSync(require('node:path').join(dir,f), 'utf8');
  assert.equal(JSON.parse(read('src/app-info.json')).license, 'MIT License');
  const footer = read('src/index.template.html').match(/<footer\b[\s\S]*?<\/footer>/)[0];
  assert.ok(footer.includes('<!--BK:LICENSE-->') || footer.includes('MIT License'));
  assert.ok(read('LICENSE').includes('MIT License'));
});
