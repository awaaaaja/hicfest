<script setup>
import { ref, onMounted } from 'vue'
import { h, defineComponent } from 'vue'
import { useSiteMedia } from '../../composables/useSiteMedia.js'

const props = defineProps({ card: Object })
const emit = defineEmits(['close'])

const open = ref(false)

onMounted(() => {
  requestAnimationFrame(() => { open.value = true })
  document.body.style.overflow = 'hidden'
})

function close() {
  open.value = false
  document.body.style.overflow = ''
  setTimeout(() => emit('close'), 200)
}

const ProgramImg = defineComponent({
  props: { mediaKey: String },
  setup(props) {
    const { url, alt } = useSiteMedia(props.mediaKey)
    return () => h('img', {
      src: url.value,
      alt: alt.value,
      class: 'w-full h-full object-cover',
    })
  },
})
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      :class="open ? 'pointer-events-auto' : 'pointer-events-none'"
    >
      <transition name="modal-bg">
        <div
          v-if="open"
          class="absolute inset-0 bg-black/50 backdrop-blur-sm"
          @click="close"
        ></div>
      </transition>

      <transition name="modal-card">
        <div
          v-if="open"
          class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        >
          <button
            @click="close"
            class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors"
          >
            <svg class="w-5 h-5 text-granite" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <div class="aspect-[16/9] overflow-hidden rounded-t-2xl">
            <ProgramImg :mediaKey="card.mediaKey" />
          </div>

          <div class="p-6 lg:p-8">
            <h3 class="text-2xl lg:text-3xl font-display font-bold text-forest">{{ card.title }}</h3>
            <p class="text-granite/60 mt-4 font-body leading-relaxed">{{ card.detailedDesc }}</p>

            <div v-if="card.highlights?.length" class="mt-6">
              <h4 class="font-display font-semibold text-forest text-sm mb-3">Sorotan Program</h4>
              <ul class="space-y-2">
                <li
                  v-for="(item, i) in card.highlights"
                  :key="i"
                  class="flex items-start gap-3"
                >
                  <svg class="w-5 h-5 text-gold shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span class="text-granite/70 font-body text-sm">{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-bg-enter-active { transition: opacity 0.2s ease; }
.modal-bg-leave-active { transition: opacity 0.15s ease; }
.modal-bg-enter-from { opacity: 0; }
.modal-bg-leave-to { opacity: 0; }

.modal-card-enter-active { transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1); }
.modal-card-leave-active { transition: all 0.15s ease; }
.modal-card-enter-from { opacity: 0; transform: scale(0.95) translateY(10px); }
.modal-card-leave-to { opacity: 0; transform: scale(0.95); }
</style>
