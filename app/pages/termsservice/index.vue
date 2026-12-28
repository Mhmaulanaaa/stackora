<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Terms of Service - Stackora",
  description: "Read the terms and conditions for using Stackora.",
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
        Terms of Service
      </h1>

      <p class="mt-3 text-sm text-[var(--stackora-text-muted)]">
        Last updated: December 28, 2026
      </p>
    </div>

    <div class="space-y-8 text-sm leading-7 text-[var(--stackora-text-muted)]">
      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using Stackora, you agree to these Terms of Service. If you do
          not agree, please do not use the platform.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          2. User Accounts
        </h2>
        <p>
          You are responsible for maintaining the confidentiality of your account
          credentials and for all activities performed through your account. Please
          provide accurate information when registering.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          3. Platform Usage
        </h2>
        <p>
          Stackora provides access to digital products such as templates, UI kits, and
          developer resources. You agree not to misuse the platform, interfere with its
          operation, or violate applicable laws.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          4. Digital Products
        </h2>
        <p>
          Digital products available on Stackora may have different availability and usage
          conditions. Product descriptions and applicable license terms should be reviewed
          before use.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          5. Intellectual Property
        </h2>
        <p>
          Stackora's branding, design, and platform content are protected by applicable
          intellectual property laws. Product ownership and usage rights remain subject to
          the relevant product license.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          6. Changes to These Terms
        </h2>
        <p>
          We may update these Terms of Service from time to time. Continued use of
          Stackora after changes are published means you accept the updated terms.
        </p>
      </section>

      <section>
        <h2 class="mb-2 text-lg font-semibold text-[var(--stackora-text)]">
          7. Contact Us
        </h2>
        <p>
          If you have questions about these terms, please contact our team through the
          official Stackora contact channel.
        </p>
      </section>
    </div>

    <div class="mt-12 border-t border-[var(--stackora-border)] pt-6">
      <p class="text-sm text-[var(--stackora-text-muted)]">
        Thank you for being part of Stackora.
      </p>
    </div>
  </div>
</template>
