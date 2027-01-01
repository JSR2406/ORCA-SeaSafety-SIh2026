// Offline fixture contract. Nothing here represents a real place, observation,
// advisory, route, vessel or safety recommendation.
export const cases = ['synthetic', 'stale', 'unavailable', 'unknown_age']

export function fixture(caseName) {
  const state = cases.includes(caseName) ? caseName : 'unavailable'
  return {
    schema_version: 1,
    data_state: state,
    source_kind: 'synthetic_fixture',
    source: 'ORCA reviewer fixture (fictional)',
    observed_at: null,
    simulated_observed_at: state === 'stale' ? '2020-01-01T00:00:00Z' : null,
    freshness: {synthetic:'not_applicable',stale:'stale_fixture',unavailable:'not_available',unknown_age:'unknown'}[state],
    metrics: state === 'synthetic' ? {wave_height_m:1.4,wind_speed_kts:9.7,surface_temperature_c:28.7} : null,
    is_live: false, operational_safety: 'unknown', operational_use_allowed: false,
    alerts_dispatch_enabled: false, alerts: [],
    notice: 'Illustrative demo only. Not an operational assessment or a live advisory.',
  }
}

// Reviewer presentation never trusts any transport's live/safe/dispatch
// booleans. Only explicitly synthetic fixture metrics can be displayed.
export function presentation(payload) {
  const markedSynthetic = payload?.schema_version === 1 &&
    payload?.source_kind === 'synthetic_fixture' && payload?.source === 'ORCA reviewer fixture (fictional)' &&
    payload?.is_live === false && payload?.operational_use_allowed === false &&
    payload?.operational_safety === 'unknown' && payload?.alerts_dispatch_enabled === false
  const state = markedSynthetic && cases.includes(payload?.data_state) ? payload.data_state : 'unavailable'
  const expected = fixture(state)
  const matchesMetrics = state === 'synthetic' && payload.observed_at === null &&
    payload.freshness === 'not_applicable' && Object.keys(expected.metrics).every(key =>
      typeof payload.metrics?.[key] === 'number' && payload.metrics[key] === expected.metrics[key])
  // Reconstruct only from reviewed fixture values; never echo arbitrary
  // payload fields, operational verdicts, phone numbers, alerts or coordinates.
  if (state === 'synthetic' && !matchesMetrics) return fixture('unavailable')
  return expected
}
