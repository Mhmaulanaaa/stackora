<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

const fullName = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const agreeToTerms = ref(false);

const passwordMismatch = computed(() => {
  return confirmPassword.value.length > 0 && password.value !== confirmPassword.value;
});

const handleRegister = () => {
  if (password.value !== confirmPassword.value) {
    return;
  }

  if (!agreeToTerms.value) {
    return;
  }

  // TODO: Integrasikan dengan API registration.
  console.log("Register form:", {
    fullName: fullName.value,
    email: email.value,
    password: password.value,
  });
};
</script>

<template>
  <div class="auth-card">
    <!-- BRANDING PANEL -->
    <section class="auth-visual">
      <div class="auth-visual-glow" />

      <div class="auth-visual-content">
        <div class="auth-visual-logo">S</div>

        <span class="auth-visual-label">START SOMETHING GREAT</span>

        <h1>
          Your ideas.
          <br />
          <span>Your next big thing.</span>
        </h1>

        <p>
          Join Stackora and discover the digital resources that help you create, innovate,
          and build with confidence.
        </p>

        <div class="auth-visual-bottom">
          <div class="auth-visual-line" />
          <span>BUILD BETTER. LAUNCH FASTER.</span>
        </div>
      </div>

      <div class="auth-visual-decoration decoration-one" />
      <div class="auth-visual-decoration decoration-two" />
    </section>

    <!-- REGISTER FORM -->
    <section class="auth-form-panel">
      <div class="auth-form-container">
        <div class="auth-mobile-brand">
          <span class="auth-mobile-logo">S</span>
          <span>Stackora</span>
        </div>

        <div class="auth-heading">
          <span class="auth-eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p>Join Stackora and find the right resources for your next project.</p>
        </div>

        <form class="auth-form" @submit.prevent="handleRegister">
          <div class="auth-field">
            <label for="register-name">Full name</label>

            <UInput
              id="register-name"
              v-model="fullName"
              type="text"
              placeholder="Enter your full name"
              icon="i-lucide-user-round"
              size="lg"
              autocomplete="name"
              required
              class="w-full"
            />
          </div>

          <div class="auth-field">
            <label for="register-email">Email address</label>

            <UInput
              id="register-email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              icon="i-lucide-mail"
              size="lg"
              autocomplete="email"
              required
              class="w-full"
            />
          </div>

          <div class="auth-field">
            <label for="register-password">Password</label>

            <UInput
              id="register-password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Create a password"
              icon="i-lucide-lock-keyhole"
              size="lg"
              autocomplete="new-password"
              minlength="8"
              required
              class="w-full"
            >
              <template #trailing>
                <button
                  type="button"
                  class="auth-password-toggle"
                  :aria-label="showPassword ? 'Hide password' : 'Show password'"
                  @click="showPassword = !showPassword"
                >
                  <UIcon
                    :name="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                    class="size-4"
                  />
                </button>
              </template>
            </UInput>

            <span class="auth-hint">Use at least 8 characters.</span>
          </div>

          <div class="auth-field">
            <label for="register-confirm-password"> Confirm password </label>

            <UInput
              id="register-confirm-password"
              v-model="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="Re-enter your password"
              icon="i-lucide-shield-check"
              size="lg"
              autocomplete="new-password"
              required
              :color="passwordMismatch ? 'error' : 'neutral'"
              class="w-full"
            >
              <template #trailing>
                <button
                  type="button"
                  class="auth-password-toggle"
                  :aria-label="showConfirmPassword ? 'Hide password' : 'Show password'"
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  <UIcon
                    :name="showConfirmPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                    class="size-4"
                  />
                </button>
              </template>
            </UInput>

            <span v-if="passwordMismatch" class="auth-error">
              Passwords do not match.
            </span>
          </div>

          <label class="auth-checkbox">
            <input v-model="agreeToTerms" type="checkbox" required />
            <span>
              I agree to the
              <NuxtLink to="/termsservice">Terms of Service</NuxtLink>
              and
              <NuxtLink to="/privacypolicy">Privacy Policy</NuxtLink>.
            </span>
          </label>

          <UButton
            type="submit"
            block
            size="xl"
            color="primary"
            class="auth-submit group"
            trailing-icon="i-lucide-arrow-right"
            :disabled="passwordMismatch || !agreeToTerms"
          >
            <span>Create Account</span>
          </UButton>
        </form>

        <div class="auth-divider">
          <span>ALREADY A MEMBER?</span>
        </div>

        <p class="auth-switch">
          Already have an account?
          <NuxtLink to="/login">Sign in</NuxtLink>
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Shared authentication styles */
.auth-card {
  display: grid;
  width: 100%;
  max-width: 1080px;
  min-height: 680px;
  grid-template-columns: 0.9fr 1.1fr;
  overflow: hidden;
  border: 1px solid var(--stackora-border);
  border-radius: 24px;
  background: var(--stackora-surface);
  box-shadow: 0 25px 70px rgba(15, 23, 42, 0.07);
}

.auth-visual {
  position: relative;
  display: flex;
  min-width: 0;
  align-items: center;
  overflow: hidden;
  padding: 55px 45px;
  isolation: isolate;

  /* Mengikuti background Hero Stackora */
  background: #f8fafc;
  color: #0f172a;
}

/* Radial gradient + grid */
.auth-visual-background {
  position: absolute;
  inset: 0;
  z-index: -1;

  background-image: radial-gradient(
      ellipse at top,
      rgba(16, 185, 129, 0.16),
      transparent 60%
    ),
    linear-gradient(to right, rgba(148, 163, 184, 0.13) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.13) 1px, transparent 1px);

  background-size: auto, 48px 48px, 48px 48px;

  mask-image: linear-gradient(to bottom, black, transparent 95%);

  -webkit-mask-image: linear-gradient(to bottom, black, transparent 95%);
}

/* Emerald glow */
.auth-visual-glow {
  position: absolute;
  top: 25%;
  right: -100px;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.14);
  filter: blur(90px);
  pointer-events: none;
}

/* Content */
.auth-visual-content {
  position: relative;
  z-index: 2;
  width: 100%;
}

.auth-visual-logo,
.auth-mobile-logo {
  display: flex;
  width: 52px;
  height: 52px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(5, 150, 105, 0.15);
  border-radius: 15px;
  background: #047857;
  color: white;
  font-size: 29px;
  font-weight: 900;
  box-shadow: 0 8px 20px rgba(5, 150, 105, 0.18);
}

.auth-visual-label {
  display: block;
  margin-top: 65px;
  color: #047857;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.18em;
}

.auth-visual h1 {
  margin-top: 18px;
  color: #0f172a;
  font-size: clamp(38px, 4vw, 53px);
  font-weight: 850;
  line-height: 1.08;
  letter-spacing: -0.065em;
}

.auth-visual h1 span {
  color: #059669;
}

.auth-visual-content > p {
  max-width: 350px;
  margin-top: 22px;
  color: #64748b;
  font-size: 13px;
  line-height: 1.9;
}

.auth-visual-bottom {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 80px;
}

.auth-visual-line {
  width: 35px;
  height: 2px;
  background: #059669;
}

.auth-visual-bottom span {
  color: #64748b;
  font-size: 8px;
  font-weight: 750;
  letter-spacing: 0.16em;
}

/* Decorative circles */
.auth-visual-decoration {
  position: absolute;
  border: 1px solid rgba(5, 150, 105, 0.12);
  border-radius: 50%;
  pointer-events: none;
}

.decoration-one {
  right: -100px;
  bottom: -140px;
  width: 330px;
  height: 330px;
}

.decoration-two {
  right: -55px;
  bottom: -95px;
  width: 240px;
  height: 240px;
}

.auth-form-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 45px clamp(25px, 5vw, 65px);
}

.auth-form-container {
  width: 100%;
  max-width: 390px;
}

.auth-mobile-brand {
  display: none;
}

.auth-eyebrow {
  color: #059669;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.17em;
}

.auth-heading h2 {
  margin-top: 12px;
  font-size: 29px;
  font-weight: 850;
  letter-spacing: -0.055em;
}

.auth-heading p {
  margin-top: 9px;
  color: var(--stackora-text-muted);
  font-size: 12px;
  line-height: 1.8;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 17px;
  margin-top: 27px;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.auth-field label {
  color: var(--stackora-text);
  font-size: 12px;
  font-weight: 700;
}

.auth-hint,
.auth-error {
  font-size: 10px;
}

.auth-hint {
  color: var(--stackora-text-muted);
}

.auth-error {
  color: #dc2626;
}

.auth-password-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--stackora-text-muted);
}

.auth-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: var(--stackora-text-muted);
  font-size: 10px;
  line-height: 1.7;
  cursor: pointer;
}

.auth-checkbox input {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  margin-top: 2px;
  accent-color: #059669;
}

.auth-checkbox a {
  color: #059669;
  font-weight: 700;
}

.auth-submit {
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

.auth-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  filter: brightness(1.08);
  box-shadow: 0 12px 28px rgba(5, 150, 105, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.auth-submit:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(5, 150, 105, 0.2);
}

.auth-submit:disabled {
  cursor: not-allowed;
  opacity: 0.5;
  box-shadow: none;
}

.auth-submit :deep(svg) {
  transition: transform 0.25s ease;
}

.auth-submit:hover:not(:disabled) :deep(svg) {
  transform: translateX(4px);
}

.auth-divider {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: 27px;
}

.auth-divider::before,
.auth-divider::after {
  height: 1px;
  flex: 1;
  background: var(--stackora-border);
  content: "";
}

.auth-divider span {
  color: var(--stackora-text-muted);
  font-size: 9px;
  font-weight: 750;
  letter-spacing: 0.12em;
}

.auth-switch {
  margin-top: 19px;
  color: var(--stackora-text-muted);
  font-size: 12px;
  text-align: center;
}

.auth-switch a {
  color: #059669;
  font-weight: 750;
}

.dark .auth-card {
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.2);
}

.dark .auth-visual {
  background: #020617;
  color: #f8fafc;
}

.dark .auth-visual-background {
  background-image: radial-gradient(
      ellipse at top,
      rgba(16, 185, 129, 0.18),
      transparent 60%
    ),
    linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
}

.dark .auth-visual h1 {
  color: #f8fafc;
}

.dark .auth-visual-content > p,
.dark .auth-visual-bottom span {
  color: #94a3b8;
}

.dark .auth-visual-decoration {
  border-color: rgba(16, 185, 129, 0.15);
}

@media (max-width: 767px) {
  .auth-card {
    max-width: 470px;
    min-height: auto;
    grid-template-columns: 1fr;
    border-radius: 19px;
  }

  .auth-visual {
    display: none;
  }

  .auth-form-panel {
    padding: 32px 25px;
  }

  .auth-mobile-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 30px;
    font-size: 19px;
    font-weight: 850;
  }

  .auth-mobile-logo {
    width: 38px;
    height: 38px;
    border: 0;
    border-radius: 10px;
    background: #047857;
    font-size: 21px;
  }
}
</style>
