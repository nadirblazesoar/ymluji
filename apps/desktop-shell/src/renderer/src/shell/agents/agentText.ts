// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { AppLanguage } from '@platform/settings/schema/appSettings'

import { agentTextEn } from './agentTextEn'
import { agentTextZh } from './agentTextZh'
import type { AgentText } from './agentTextTypes'

export type { AgentText } from './agentTextTypes'

export const agentText: Record<AppLanguage, AgentText> = {
  'zh-CN': agentTextZh,
  'en-US': agentTextEn
}
