export function money(v: number) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(v)
}

