<script setup lang="ts">
import BaseNavbar from "~/components/layout/BaseNavbar.vue";
import BaseFooter from "~/components/layout/BaseFooter.vue";
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <BaseNavbar />

    <main class="flex-1">
      <slot />
    </main>

    <BaseFooter />
  </div>
</template>
