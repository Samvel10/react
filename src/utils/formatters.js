export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

export function createOrderNumber() {
  return `GC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}
