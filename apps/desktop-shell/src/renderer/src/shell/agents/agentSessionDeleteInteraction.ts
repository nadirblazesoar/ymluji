// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type SessionDeleteClickIntent = 'confirm' | 'delete'

export function getSessionDeleteClickIntent(input: {
  confirming: boolean
  modifierPressed: boolean
}): SessionDeleteClickIntent {
  return input.confirming || input.modifierPressed ? 'delete' : 'confirm'
}
