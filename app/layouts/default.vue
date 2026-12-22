<script setup lang="ts">
import BaseNavbar from "~/components/layout/BaseNavbar.vue";
import BaseFooter from "~/components/layout/BaseFooter.vue";
import BaseBackToTop from "~/components/base/BaseBackToTop.vue";
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <BaseNavbar />

    <main class="flex-1">
      <slot />
    </main>

    <BaseFooter />

    <BaseBackToTop />
  </div>
</template>
