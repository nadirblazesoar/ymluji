// free signals: https://194-242-56-10.sslip.io/m/gh
import type { PlatformApi } from '@platform/desktop/preload'

declare global {
  interface Window {
    platform: PlatformApi
  }
}

export {}
