// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
type SelectionLike = Pick<Selection, 'rangeCount' | 'isCollapsed' | 'toString'>

export function readSelectedText(selection: SelectionLike | null | undefined): string {
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
    return ''
  }

  return selection.toString().trim()
}
