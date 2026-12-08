// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { DiscordRuntimeRepository } from './DiscordRuntimeRepository'

export class DiscordRuntimeMaintenance {
  constructor(private readonly repository: DiscordRuntimeRepository) {}
  runOnce(): void { try { this.repository.cleanupAudits() } catch {} }
}
