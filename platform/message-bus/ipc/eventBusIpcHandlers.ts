// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ipcMain } from 'electron'

import { IpcChannels } from '../../desktop/ipc/channels'
import { getEventBusRuntime } from './registerEventBusIpc'

export function registerEventBusIpcHandlers(): void {
  ipcMain.handle(IpcChannels.eventBusGetDiagnostics, (_event, query) => getEventBusRuntime().getDiagnostics(query))
}
