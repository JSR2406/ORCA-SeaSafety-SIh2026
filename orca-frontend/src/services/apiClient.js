// Operational client was quarantined in reviewer mode. All legacy view source
// remains recoverable, and the original adapter is retained in Git history.
// No HTTP requests, direct data feeds, credentials, device data, cached
// outboxes, or misleading locally-created/acknowledged/sent states.
const disabled = () => ({ isLive:false, status:'operational_unavailable', operational_safety:'unknown', operational_use_allowed:false, sent:false, demo:true })
const unavailable = async () => disabled()
const noOperation = async () => { throw new Error('Operational function disabled in reviewer mode') }

export function setOperatorToken() {}
export function getOperatorToken() { return null }
export const operatorLogin = noOperation
export const checkBackendHealth = async () => ({...disabled(), database:'not_checked'})
export const getDatasetsStatus = async () => ({...disabled(), data:[]})
export const sendChatMessage = noOperation
export const getMarineBriefing = unavailable
export const analyzeRoute = unavailable
export const getBackendAlerts = async () => ({...disabled(),alerts:[],total:0})
export const createBackendAlert = noOperation
export const acknowledgeBackendAlert = noOperation
export const getSmsOutbox = () => []
export const syncSmsOutbox = async () => ({...disabled(),attempted:0,synced:0,results:[]})
export const dispatchSmsAlert = async () => ({...disabled(),status:'disabled',sent:false})
export const getSmsDispatchLog = async () => ({...disabled(),entries:[],total:0})
export const getRealMarineWarnings = async () => ({...disabled(),hazards:[]})
export const getHazards = async () => ({...disabled(),hazards:[]})
export const getOceanConditions = unavailable
export const getRealPfzZones = async () => ({...disabled(),zones:[]})
export const getMlDashboardMetrics = unavailable
export const createScenario = noOperation
export const getVoiceProvidersStatus = unavailable
export const transcribeAudioWithSarvam = noOperation
export const synthesizeAudioWithSarvam = noOperation
