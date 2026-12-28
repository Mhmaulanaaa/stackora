<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Privacy Policy - Stackora",
  description: "Learn how Stackora collects and protects your information.",
});
</script>

<template>
  <div class="mx-auto w-full max-w-3xl py-8">
    <NuxtLink
      to="/login"
      class="mb-8 inline-flex items-center gap-2 text-sm text-[var(--stackora-text-muted)] hover:text-emerald-600"
    >
      <UIcon name="i-lucide-arrow-left" />
      Back to login
    </NuxtLink>

    <div class="mb-10">
      <span
        class="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400"
      >
        Legal
      </span>

      <h1
        class="mt-3 text-3xl font-bold tracking-tight text-[var(--stackora-text)] sm:text-4xl"
      >
        Privacy Policy
      </h1>

      <p class="mt-3 text-sm text-[var(--stackora-text-muted)]">
        Last updated: December 28, 2026
      </p>
    </div>

    <div class="space-y-8 text-sm leading-7 text-[var(--stackora-text-muted)]">
      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          1. Introduction
        </h2>
        <p>
          Welcome to Stackora. We respect your privacy and are committed to protecting the
          personal information you share with us when using our platform.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          2. Information We Collect
        </h2>
        <p>
          We may collect information such as your name, email address, account
          credentials, and information related to your use of Stackora.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          3. How We Use Your Information
        </h2>
        <p>
          Your information may be used to manage your account, provide platform services,
          improve user experience, communicate important updates, and maintain platform
          security.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          4. Data Protection
        </h2>
        <p>
          We take reasonable measures to protect your personal information from
          unauthorized access, alteration, disclosure, or destruction.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          5. Third-Party Services
        </h2>
        <p>
          Stackora may use third-party services to support platform operations. Those
          services may process information according to their own privacy policies.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          6. Contact Us
        </h2>
        <p>
          If you have questions about this Privacy Policy, please contact our team through
          the official Stackora contact channel.
        </p>
      </section>
    </div>

    <div class="mt-12 border-t border-[var(--stackora-border)] pt-6">
      <p class="text-sm text-[var(--stackora-text-muted)]">
        By using Stackora, you acknowledge that you have read this Privacy Policy.
      </p>
    </div>
  </div>
</template>
