<template>
    <ProductTable :rows="rowsDisplay" :total="totalDisplay" title="Productos">
        <template #actions>
            <button class="btn btn-primary btn-sm" @click="loadProductos" :disabled="loading">
                <span v-if="!loading">Cargar Productos</span>
                <span v-else>Cargando…</span>
            </button>
        </template>
    </ProductTable>
</template>

<script setup>
import { ref } from 'vue'
import ProductTable from '../components/ProductTable.vue'
import { useProductsTable } from '../composables/useProductsTable.js'
import { getProducts } from '../services/productService.js'

const items = ref([])
const { rowsDisplay, totalDisplay } = useProductsTable(items, { locale: 'es-SV', currency: 'USD' })

const loading = ref(false)
async function loadProductos() {
    try {
        loading.value = true
        items.value = await getProducts()
    } finally {
        loading.value = false
    }
}
</script>
