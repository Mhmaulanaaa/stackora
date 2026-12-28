<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

const email = ref("");
const isSubmitted = ref(false);

const handleSubmit = () => {
  if (!email.value.trim()) return;

  // TODO: Hubungkan ke API forgot password
  isSubmitted.value = true;
};

useSeoMeta({
  title: "Forgot Password - Stackora",
  description: "Reset your Stackora account password.",
});
</script>

<template>
  <div class="w-full max-w-md">
    <NuxtLink
      to="/login"
      class="mb-8 inline-flex items-center gap-2 text-sm text-[var(--stackora-text-muted)] transition hover:text-emerald-600"
    >
      <UIcon name="i-lucide-arrow-left" />
      Back to login
    </NuxtLink>

    <div class="mb-8">
      <div
        class="mb-5 flex size-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      >
        <UIcon name="i-lucide-lock-keyhole" class="size-6" />
      </div>

      <h1 class="text-3xl font-bold tracking-tight text-[var(--stackora-text)]">
        Forgot password?
      </h1>

      <p class="mt-3 text-sm leading-6 text-[var(--stackora-text-muted)]">
        No worries. Enter your email address and we'll send you instructions to reset your
        password.
      </p>
    </div>

    <div
      v-if="isSubmitted"
      class="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4"
    >
      <div class="flex gap-3">
        <UIcon name="i-lucide-mail-check" class="mt-0.5 size-5 text-emerald-600" />
        <div>
          <p class="font-semibold text-[var(--stackora-text)]">Check your email</p>
          <p class="mt-1 text-sm text-[var(--stackora-text-muted)]">
            If an account exists for {{ email }}, you'll receive password reset
            instructions.
          </p>
        </div>
      </div>
    </div>

    <form v-else class="space-y-5" @submit.prevent="handleSubmit">
      <div>
        <label class="mb-2 block text-sm font-medium text-[var(--stackora-text)]">
          Email address
        </label>

        <UInput
          v-model="email"
          type="email"
          placeholder="you@example.com"
          icon="i-lucide-mail"
          size="xl"
          class="w-full"
          required
        />
      </div>

      <UButton
        type="submit"
        block
        size="xl"
        color="primary"
        trailing-icon="i-lucide-arrow-right"
        class="send-submit"
      >
        Send Reset Instructions
      </UButton>
    </form>

    <p class="mt-8 text-center text-sm text-[var(--stackora-text-muted)]">
      Remember your password?
      <NuxtLink
        to="/login"
        class="font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
      >
        Sign in
      </NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.send-submit {
  position: relative;
  min-height: 54px;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(110deg, #047857 0%, #059669 50%, #0d9488 100%);
  color: white;
  font-size: 13px;
  font-weight: 750;
  letter-spacing: 0.01em;
  box-shadow: 0 8px 20px rgba(5, 150, 105, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
}

.send-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  filter: brightness(1.08);
  box-shadow: 0 12px 28px rgba(5, 150, 105, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.send-submit:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(5, 150, 105, 0.2);
}

.send-submit:disabled {
  cursor: not-allowed;
  opacity: 0.5;
  box-shadow: none;
}

.send-submit :deep(svg) {
  transition: transform 0.25s ease;
}

.send-submit:hover:not(:disabled) :deep(svg) {
  transform: translateX(4px);
}
</style>
