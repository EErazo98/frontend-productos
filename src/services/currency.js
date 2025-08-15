export function formatCurrency(value, { locale = 'es-SV', currency = 'USD' } = {}) {
  const n = Number(value) || 0
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(n)
}
//Formatear numero como moneda