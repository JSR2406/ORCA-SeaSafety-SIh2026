import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cases, fixture, presentation } from '../src/lib/reviewerTelemetry.mjs'
import { dispatchSmsAlert, syncSmsOutbox, getSmsOutbox, getSmsDispatchLog, operatorLogin, createBackendAlert, acknowledgeBackendAlert } from '../src/services/apiClient.js'

for (const c of cases) {
  test(`fictional ${c} cannot certify operational safety`,()=> {
    const row = presentation(fixture(c))
    assert.equal(row.data_state,c)
    assert.equal(row.operational_safety,'unknown')
    assert.equal(row.observed_at,null)
    assert.equal(row.operational_use_allowed,false)
    assert.equal(row.alerts_dispatch_enabled,false)
    assert.deepEqual(row.alerts,[])
    assert.equal(Boolean(row.metrics),c==='synthetic')
    assert.equal(Boolean(row.simulated_observed_at),c==='stale')
  })
}
test('arbitrary live/safe/alert or unknown provenance is withheld',()=>{
  for(const input of [null, {}, {...fixture('synthetic'), is_live:true},
    {...fixture('synthetic'),operational_safety:'SAFE'},
    {...fixture('synthetic'), operational_use_allowed:true},
    {...fixture('synthetic'),alerts_dispatch_enabled:true},
    {...fixture('synthetic'),source:'Official agency'},
    {...fixture('synthetic'),metrics:{wave_height_m:0,wind_speed_kts:0,surface_temperature_c:25}}]) {
    const row=presentation(input)
    assert.equal(row.data_state,'unavailable')
    assert.equal(row.metrics,null)
    assert.equal(row.operational_safety,'unknown')
    assert.equal(row.alerts_dispatch_enabled,false)
  }
})
test('legacy SMS/outbox/alert actions never fetch or synthesize success',async()=>{
  const oldFetch=globalThis.fetch, oldStorage=globalThis.localStorage
  globalThis.fetch=()=>{throw Error('network not permitted')}
  try {
    const payload={phone:'SYNTHETIC_ONLY',message:'test'}
    const result=await dispatchSmsAlert(payload)
    assert.equal(result.sent,false)
    assert.equal(result.status,'disabled')
    assert.equal((await syncSmsOutbox()).attempted,0)
    assert.deepEqual(getSmsOutbox(),[])
    assert.deepEqual((await getSmsDispatchLog()).entries,[])
    await assert.rejects(operatorLogin(payload),/disabled/)
    await assert.rejects(createBackendAlert(payload),/disabled/)
    await assert.rejects(acknowledgeBackendAlert('test'),/disabled/)
  } finally {globalThis.fetch=oldFetch}
})
test('reviewer frontend disables backend proxy and sensor permissions', async()=>{
  const {default:config}=await import('../next.config.mjs')
  assert.equal(config.rewrites,undefined)
  const headers=(await config.headers())[0].headers
  const policy=headers.find(h=>h.key==='Permissions-Policy').value
  assert.match(policy,/geolocation=\(\)/)
  assert.match(policy,/microphone=\(\)/)
  assert.match(headers.find(h=>h.key==='Content-Security-Policy').value,/connect-src 'self';/)
})
test('all public pages mount the safe reviewer, not a legacy live client',async()=>{
  const fs=await import('node:fs/promises')
  const path=await import('node:path')
  const root=path.resolve('src/app')
  async function scan(dir) {
    const entries=await fs.readdir(dir,{withFileTypes:true})
    let count=0
    for(const e of entries){
      const p=path.join(dir,e.name)
      if(e.isDirectory()) count+=await scan(p)
      else if(e.name==='page.jsx') { const source=await fs.readFile(p,'utf8'); assert.match(source,/^export \{ default \} from ['"][.\/]+components\/ReviewerPage['"];\s*$/); count++ }
    }
    return count
  }
  assert.equal(await scan(root),18)
  const layout=await fs.readFile(path.join(root,'layout.jsx'),'utf8')
  assert.doesNotMatch(layout,/BackendProvider|UserRoleProvider|fetch\(|https:/)
})
