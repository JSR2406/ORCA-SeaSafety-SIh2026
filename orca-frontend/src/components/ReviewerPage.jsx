'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cases, fixture, presentation } from '../lib/reviewerTelemetry.mjs'

const pages = {
  '/': 'Prototype overview', '/dashboard': 'Telemetry reviewer', '/marine-map': 'Marine map concept',
  '/safety': 'Safety evidence review', '/alerts': 'Alert workflow', '/routes': 'Route workflow',
  '/fishing': 'Fishing-zone workflow', '/ai-copilot': 'Copilot workflow', '/analytics': 'Analytics',
  '/knowledge': 'Knowledge workflow', '/login': 'Operator access', '/ml-governance': 'Model governance',
  '/mobile': 'Mobile reviewer', '/multilingual': 'Language workflow', '/scenarios': 'Scenario reviewer',
  '/settings': 'Reviewer settings', '/system-health': 'System status', '/workflow': 'Agent workflow'
}
const labels = {synthetic:'Fictional sample',stale:'Stale observation simulation',unavailable:'No data',unknown_age:'Unknown observation age'}
const style = {
  page:{minHeight:'100vh',background:'#071b29',color:'#eaf4fb',fontFamily:'system-ui,sans-serif',padding:'24px',lineHeight:1.5},
  wrap:{maxWidth:1000,margin:'0 auto'}, card:{background:'#102938',border:'1px solid #385366',borderRadius:14,padding:20,marginTop:16},
  note:{background:'#332713',border:'2px solid #ffcc73',padding:18,borderRadius:12,color:'#ffe0a8',marginTop:20},
  nav:{display:'flex',gap:16,flexWrap:'wrap',marginTop:18}, link:{color:'#b5d9ed',textDecoration:'underline'},
  metric:{background:'#173443',border:'1px solid #385366',borderRadius:10,padding:12}, grid:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(165px,1fr))',gap:12}
}

export default function ReviewerPage() {
  const pathname = usePathname()
  const [scenario,setScenario] = useState('synthetic')
  const data = presentation(fixture(scenario))
  const title = pages[pathname] || 'Prototype reviewer'
  return <main style={style.page}>
    <div style={style.wrap}>
      <div style={{fontSize:13,letterSpacing:2,color:'#b5d9ed'}}>ORCA SEASAFETY · SIH REVIEWER</div>
      <h1 style={{fontSize:32,margin:'8px 0'}}>{title}</h1>
      <div role="alert" style={style.note}><strong>DEMONSTRATION ONLY — operational safety unknown.</strong>
        <p>This is a fictional, offline prototype. It provides no departure, navigation, fishing, distress-response or safety authorization. No live feeds, emergency dispatch or verified alerts are connected.</p>
      </div>
      <nav aria-label="Reviewer navigation" style={style.nav}>
        {['/dashboard','/marine-map','/safety','/alerts','/routes','/ai-copilot','/workflow'].map(path=><Link key={path} href={path} style={style.link}>{pages[path]}</Link>)}
      </nav>
      <section style={style.card} aria-label="Telemetry data provenance">
        <h2>Data state and provenance</h2>
        <p>Choose a <strong>simulated</strong> input condition. Every scenario remains non-operational; the viewer never requests device location or a live provider.</p>
        <label>Reviewer case{' '}<select value={scenario} onChange={e=>setScenario(e.target.value)} style={{background:'#173443',color:'#eaf4fb',padding:8,border:'1px solid #b5d9ed',borderRadius:6}}>
          {cases.map(c=><option key={c} value={c}>{labels[c]}</option>)}
        </select></label>
        <dl><dt><strong>Data state</strong></dt><dd>{labels[data.data_state]}</dd>
          <dt><strong>Source</strong></dt><dd>{data.source}</dd>
          <dt><strong>Observation time</strong></dt><dd>Not available — no actual observation</dd>
          {data.simulated_observed_at && <><dt><strong>Fictional stale timestamp</strong></dt><dd>{data.simulated_observed_at} (test case only)</dd></>}
          <dt><strong>Freshness</strong></dt><dd>{data.freshness.replace(/_/g,' ')}</dd>
          <dt><strong>Safety decision</strong></dt><dd>Unknown / not assessed</dd>
        </dl>
        {data.metrics ? <div style={style.grid} aria-label="Illustrative values only">
          <div style={style.metric}><small>FICTIONAL WAVE HEIGHT</small><div>{data.metrics.wave_height_m} m</div></div>
          <div style={style.metric}><small>FICTIONAL WIND SPEED</small><div>{data.metrics.wind_speed_kts} kt</div></div>
          <div style={style.metric}><small>FICTIONAL SURFACE TEMPERATURE</small><div>{data.metrics.surface_temperature_c} °C</div></div>
        </div> : <p role="status"><strong>Measurements withheld.</strong> The simulated observation is missing, stale or its age is unknown.</p>}
      </section>
      <section style={style.card} aria-label="Alert and safety controls">
        <h2>Operational functions disabled</h2>
        <ul>
          <li>Risk score / safe-to-sail assessment: unavailable.</li>
          <li>Route planning / recommendations and fishing-zone guidance: disabled.</li>
          <li>Active bulletins: not verified; no alerts presented as current.</li>
          <li>Operator identity: not verified. Role selection does not grant privileges.</li>
          <li>SOS, SMS, auto-alert, acknowledgment and emergency location collection: disabled. No messages will be sent.</li>
        </ul>
        <button disabled style={{padding:'10px 14px',opacity:.6,background:'#54606b',color:'#fff',border:0,borderRadius:8}}>Alert dispatch disabled</button>
      </section>
      <p style={{color:'#b5d9ed',marginTop:20,fontSize:14}}>Legacy concept screens are retained in source for future engineering, but not mounted by the reviewer. Independent source-age validation and verified operator authorization are release blockers.</p>
    </div>
  </main>
}
