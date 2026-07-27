<script setup>
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'

defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  emptyMessage: { type: String, default: 'Belum ada data' },
  error: { type: String, default: null },
  page: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 },
})

const emit = defineEmits(['rowClick', 'prevPage', 'nextPage'])

function onRowClick(row) {
  emit('rowClick', row)
}
</script>

<template>
  <div class="bg-white rounded-xl border border-granite/10 overflow-hidden">
    <div v-if="loading" class="p-8">
      <div class="space-y-3">
        <div v-for="i in 5" :key="i" class="h-10 bg-granite/10 rounded animate-pulse"></div>
      </div>
    </div>

    <div v-else-if="error" class="p-8 text-center">
      <p class="text-red-500 font-body text-sm">{{ error }}</p>
    </div>

    <div v-else-if="!rows.length" class="p-8 text-center">
      <p class="text-granite/40 font-body text-sm">{{ emptyMessage }}</p>
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full text-sm font-body">
        <thead>
          <tr class="border-b border-granite/10">
            <th v-for="col in columns" :key="col.key" class="text-left py-3 px-4 text-granite/50 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, i) in rows"
            :key="row.id || i"
            class="border-b border-granite/5 hover:bg-forest/5 transition-colors cursor-pointer"
            @click="onRowClick(row)"
          >
            <td v-for="col in columns" :key="col.key" class="py-3 px-4 text-forest whitespace-nowrap">
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="totalPages > 1" class="flex items-center justify-between px-4 py-3 border-t border-granite/10">
      <p class="text-xs text-granite/40 font-body">Halaman {{ page }} dari {{ totalPages }}</p>
      <div class="flex gap-1">
        <button
          :disabled="page <= 1"
          class="p-1.5 rounded hover:bg-granite/10 disabled:opacity-30 transition-colors"
          @click="emit('prevPage')"
        >
          <ChevronLeftIcon class="w-4 h-4 text-forest" />
        </button>
        <button
          :disabled="page >= totalPages"
          class="p-1.5 rounded hover:bg-granite/10 disabled:opacity-30 transition-colors"
          @click="emit('nextPage')"
        >
          <ChevronRightIcon class="w-4 h-4 text-forest" />
        </button>
      </div>
    </div>
  </div>
</template>
