import { computed } from 'vue'
import { formatCurrency } from '@/services/currency'

export function useProductsTable(itemsRef, opts = { locale: 'es-SV', currency: 'USD' }) {
  const rowsRaw = computed(() =>
    (itemsRef.value || [])
      .map((p) => ({ ...p, precioNum: Number(p.precio) }))
      .filter((p) => Number.isFinite(p.precioNum))
  )

  const total = computed(() => rowsRaw.value.reduce((acc, p) => acc + p.precioNum, 0))
  
  const rowsDisplay = computed(() =>
    rowsRaw.value.map((p, i) => ({
      key: p.id ?? `${p.nombre}-${i}`,
      nombre: p.nombre,
      precio: formatCurrency(p.precioNum, opts)
    }))
  )

  const totalDisplay = computed(() => formatCurrency(total.value, opts))

  return { rowsDisplay, totalDisplay }
}
