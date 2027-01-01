import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const names=['index','ai-copilot','alerts','analytics','dashboard','fishing','knowledge','login','marine-map','ml-governance','mobile','multilingual','routes','safety','scenarios','settings','system-health','workflow']
for(const name of names)test('rendered reviewer: '+name,()=>{
  const html=readFileSync('.next/server/app/'+name+'.html','utf8')
  assert.match(html,/DEMONSTRATION ONLY — operational safety unknown/)
  assert.match(html,/Alert dispatch disabled/)
  assert.match(html,/Not available — no actual observation/)
  assert.doesNotMatch(html,/safe to set sail|certified safe|GPS location acquired|SMS sent successfully/i)
})
