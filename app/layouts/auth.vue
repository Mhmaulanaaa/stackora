<script setup lang="ts">
import BaseThemeToggle from "~/components/base/BaseThemeToggle.vue";
</script>

<template>
  <main class="auth-layout relative isolate">
    <!-- HERO BACKGROUND -->
    <div
      class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.14),transparent_60%)]"
    />

    <!-- GRID PATTERN -->
    <div class="stackora-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />

    <!-- DECORATIVE GLOW -->
    <div
      class="pointer-events-none absolute -right-40 top-40 -z-10 size-[420px] rounded-full bg-emerald-400/10 blur-[120px]"
    />

    <div class="auth-topbar">
      <NuxtLink to="/" class="auth-brand">
        <span class="auth-brand-icon">S</span>
        <span>Stackora</span>
      </NuxtLink>

      <BaseThemeToggle />
    </div>

    <div class="auth-content">
      <slot />
    </div>

    <footer class="auth-footer">
      © {{ new Date().getFullYear() }} Stackora. All rights reserved.
    </footer>
  </main>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--stackora-bg);
  color: var(--stackora-text);
}

.auth-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px clamp(20px, 5vw, 72px);
}

.auth-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 850;
  letter-spacing: -0.04em;
}

.auth-brand-icon {
  display: flex;
  width: 38px;
  height: 38px;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  background: #047857;
  color: white;
  font-size: 21px;
}

.auth-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 25px 20px 55px;
}

.auth-footer {
  padding: 18px 20px;
  color: var(--stackora-text-muted);
  font-size: 11px;
  text-align: center;
}

@media (max-width: 640px) {
  .auth-topbar {
    padding: 16px 20px;
  }

  .auth-content {
    padding: 15px 16px 35px;
  }
}
</style>
