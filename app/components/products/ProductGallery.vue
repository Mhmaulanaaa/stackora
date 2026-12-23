<script setup lang="ts">
const props = defineProps<{
  images: string[];
  productName: string;
}>();

const activeImage = ref(0);

watch(
  () => props.images,
  () => {
    activeImage.value = 0;
  }
);
</script>

<template>
  <div class="space-y-4">
    <!-- Main Preview -->
    <div
      class="group relative overflow-hidden rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)]"
    >
      <div
        class="flex h-10 items-center gap-2 border-b border-[var(--stackora-border)] px-4"
      >
        <span class="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span class="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span class="h-2.5 w-2.5 rounded-full bg-green-400" />

        <div
          class="mx-auto max-w-60 flex-1 truncate rounded-md bg-[var(--stackora-bg)] px-3 py-1 text-center text-[10px] text-[var(--stackora-text-muted)]"
        >
          {{ productName }}
        </div>
      </div>

      <div class="aspect-[16/10] overflow-hidden bg-[var(--stackora-bg)]">
        <img
          v-if="images.length"
          :key="images[activeImage]"
          :src="images[activeImage]"
          :alt="`${productName} preview ${activeImage + 1}`"
          class="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
        />

        <div
          v-else
          class="flex h-full items-center justify-center text-sm text-[var(--stackora-text-muted)]"
        >
          Preview coming soon
        </div>
      </div>

      <div
        class="absolute bottom-4 right-4 rounded-lg border border-white/20 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md"
      >
        Preview {{ activeImage + 1 }} / {{ images.length }}
      </div>
    </div>

    <!-- Thumbnails -->
    <div v-if="images.length > 1" class="grid grid-cols-3 gap-3">
      <button
        v-for="(image, index) in images"
        :key="image"
        type="button"
        class="overflow-hidden rounded-xl border-2 transition-all duration-200"
        :class="
          activeImage === index
            ? 'border-emerald-500 shadow-md shadow-emerald-500/10'
            : 'border-[var(--stackora-border)] opacity-70 hover:border-emerald-400 hover:opacity-100'
        "
        :aria-label="`View preview ${index + 1}`"
        :aria-pressed="activeImage === index"
        @click="activeImage = index"
      >
        <img
          :src="image"
          :alt="`${productName} thumbnail ${index + 1}`"
          class="aspect-[16/10] w-full object-cover"
        />
      </button>
    </div>
  </div>
</template>
