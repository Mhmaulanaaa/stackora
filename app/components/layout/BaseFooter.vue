<template>
  <footer class="border-t border-[var(--stackora-border)] bg-[var(--stackora-surface)]">
    <UContainer>
      <div class="grid grid-cols-1 gap-10 py-12 md:grid-cols-4">
        <div class="md:col-span-2">
          <NuxtLink to="/" class="text-xl font-extrabold">
            Stackora<span class="text-emerald-600">.</span>
          </NuxtLink>

          <p class="mt-3 max-w-sm text-sm leading-7 text-[var(--stackora-text-muted)]">
            Discover quality templates, UI kits, and developer resources for your next
            project.
          </p>
        </div>

        <div>
          <h3 class="font-semibold">Marketplace</h3>
          <div class="mt-4 flex flex-col gap-3 text-sm text-[var(--stackora-text-muted)]">
            <NuxtLink to="/explore">Explore Products</NuxtLink>
            <NuxtLink to="/categories">Categories</NuxtLink>
          </div>
        </div>

        <div>
          <h3 class="font-semibold">Company</h3>
          <div class="mt-4 flex flex-col gap-3 text-sm text-[var(--stackora-text-muted)]">
            <NuxtLink to="/about">About Us</NuxtLink>
            <NuxtLink to="/contact">Contact</NuxtLink>
            <NuxtLink to="/terms">Terms & Conditions</NuxtLink>
            <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
          </div>
        </div>
      </div>

      <div
        class="border-t border-[var(--stackora-border)] py-6 text-center text-xs text-[var(--stackora-text-muted)]"
      >
        © {{ new Date().getFullYear() }} Stackora. All rights reserved.
      </div>
    </UContainer>
  </footer>
</template>
