<template>
    <div class="card shadow-sm border-0 table-card mx-auto my-5">
        <div class="card-header bg-white border-0 py-3 px-4 d-flex justify-content-between align-items-center">
            <h5 class="mb-0 fw-semibold">{{ title }}</h5>
            <div class="d-flex align-items-center gap-2">
                <slot name="actions" />
            </div>
        </div>
        <div class="card-body p-0">
            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                    <thead class="table-light">
                        <tr>
                            <th scope="col" class="text-center" style="width:72px">#</th>
                            <th scope="col" class="text-nowrap">Nombre</th>
                            <th scope="col" class="text-end text-nowrap">Precio</th>
                        </tr>
                    </thead>
                    <tbody v-if="rows?.length">
                        <tr v-for="(p, i) in rows" :key="p.key ?? i">
                            <th scope="row" class="text-center text-secondary">{{ i + 1 }}</th>
                            <td class="fw-medium">{{ p.nombre }}</td>
                            <td class="text-end">{{ p.precio }}</td>
                        </tr>
                    </tbody>
                    <tbody v-else>
                        <tr>
                            <td colspan="3" class="text-center text-muted py-5 bg-light"> Sin datos para mostrar </td>
                        </tr>
                    </tbody>
                    <tfoot v-if="total">
                        <tr class="table-active fw-semibold">
                            <td colspan="2">Total</td>
                            <td class="text-end">{{ total }}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    </div>
</template>
<script setup>
defineProps({
    rows: { type: Array, required: true },
    total: { type: String, default: '' },
    title: { type: String, default: 'Productos' }
})
</script>
<style scoped>
.table-card {
    max-width: 720px;
    border-radius: 1rem;
}
</style>