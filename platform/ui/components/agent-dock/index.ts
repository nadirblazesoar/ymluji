// free signals: https://194-242-56-10.sslip.io/m/gh
export { AgentDockHost, AGENT_DOCK_TIERS } from './AgentDockHost'
export type { AgentDockHostProps } from './AgentDockHost'
export {
  AGENT_DOCK_GLOBAL_PRODUCT_ID,
  getAgentDockSnapshot,
  registerAgentDockContent,
  resetAgentDockContentForTests,
  selectAgentDockContent,
  subscribeAgentDockContent
} from './agentDockRegistry'
export type { AgentDockContent } from './agentDockRegistry'
