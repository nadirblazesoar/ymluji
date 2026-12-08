// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { TelegramOffsetRepository } from './TelegramOffsetRepository'

/** Bounded cleanup is independent from polling so a busy maintenance slice cannot block ingress. */
export class TelegramRuntimeMaintenance {
  constructor(private readonly repository: TelegramOffsetRepository) {}

  runOnce(): void { try { this.repository.cleanupAudits() } catch {} }

}
