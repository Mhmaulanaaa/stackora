<script setup lang="ts">
const name = ref("");
const email = ref("");
const subject = ref("");
const message = ref("");

const contactEmail = "hello@your-domain.com";

const handleSubmit = () => {
  const mailSubject = encodeURIComponent(subject.value || "Contact from Stackora");
  const mailBody = encodeURIComponent(
    `Name: ${name.value}\nEmail: ${email.value}\n\n${message.value}`
  );

  window.location.href = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;
};

useSeoMeta({
  title: "Contact Us | Stackora",
  description: "Have a question or need help? Get in touch with the Stackora team.",
});
</script>

<template>
  <main
    class="min-h-screen overflow-hidden bg-[var(--stackora-background)] text-[var(--stackora-text)]"
  >
    <!-- Hero -->
    <section class="relative border-b border-[var(--stackora-border)]">
      <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          class="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-[100px]"
        />
        <div
          class="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-teal-500/10 blur-[90px]"
        />
      </div>

      <UContainer>
        <div class="relative py-10 sm:py-10">
          <div class="max-w-4xl">
            <!-- Badge -->
            <div
              class="mx-auto mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
            >
              <UIcon name="i-lucide-message-circle" class="size-4" />
              Get in touch
            </div>

            <!-- Heading -->
            <h1
              class="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Let's start a
              <span class="text-emerald-600 dark:text-emerald-400"> conversation. </span>
            </h1>

            <p
              class="mt-7 max-w-2xl text-base leading-8 text-[var(--stackora-text-muted)] sm:text-lg"
            >
              Have a question, suggestion, or need a little help? We're here to listen.
              Tell us what's on your mind and let's make something great happen.
            </p>

            <div
              class="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--stackora-text-muted)]"
            >
              <span class="inline-flex items-center gap-2">
                <UIcon name="i-lucide-mail" class="size-4" />
                Email support
              </span>

              <span
                class="hidden size-1 rounded-full bg-[var(--stackora-text-muted)] sm:block"
              />

              <span class="inline-flex items-center gap-2">
                <UIcon name="i-lucide-message-square" class="size-4" />
                We'd love to hear from you
              </span>
            </div>
          </div>

          <!-- Decorative element -->
          <div class="pointer-events-none absolute bottom-10 right-4 hidden lg:block">
            <div
              class="flex size-44 rotate-12 items-center justify-center rounded-[2.5rem] border border-emerald-500/20 bg-emerald-500/5"
            >
              <UIcon
                name="i-lucide-messages-square"
                class="size-24 text-emerald-600/30 dark:text-emerald-400/30"
              />
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Contact Highlights -->
    <UContainer>
      <div class="grid gap-4 py-10 sm:grid-cols-3">
        <div
          class="rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
        >
          <div
            class="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon name="i-lucide-mail" class="size-5" />
          </div>

          <h3 class="mt-4 font-semibold">General inquiries</h3>

          <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
            Questions about Stackora, our platform, or anything else.
          </p>
        </div>

        <div
          class="rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
        >
          <div
            class="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon name="i-lucide-code-2" class="size-5" />
          </div>

          <h3 class="mt-4 font-semibold">Product support</h3>

          <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
            Need help with a template or have feedback about a product?
          </p>
        </div>

        <div
          class="rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
        >
          <div
            class="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon name="i-lucide-lightbulb" class="size-5" />
          </div>

          <h3 class="mt-4 font-semibold">Ideas & feedback</h3>

          <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
            Share your ideas and help us make Stackora even better.
          </p>
        </div>
      </div>
    </UContainer>

    <!-- Main Contact Content -->
    <UContainer>
      <div class="grid gap-12 pb-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:pb-24">
        <!-- Left Information -->
        <section class="flex flex-col">
          <!-- Introduction -->
          <div>
            <span
              class="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600 dark:text-emerald-400"
            >
              Let's connect
            </span>

            <h2 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              We're all ears.
              <span class="text-[var(--stackora-text-muted)]">
                What's on your mind?
              </span>
            </h2>

            <p
              class="mt-4 max-w-md text-base leading-7 text-[var(--stackora-text-muted)]"
            >
              Whether you need assistance, want to share feedback, or simply want to say
              hello, feel free to reach out.
            </p>
          </div>

          <!-- Contact Details -->
          <div class="mt-8 space-y-4">
            <a
              :href="`mailto:${contactEmail}`"
              class="group flex items-center gap-4 rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5"
            >
              <div
                class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:text-emerald-400"
              >
                <UIcon name="i-lucide-mail" class="size-5" />
              </div>

              <div class="min-w-0 flex-1">
                <p class="text-xs font-medium text-[var(--stackora-text-muted)]">
                  Email us directly
                </p>

                <p
                  class="mt-1 break-all font-semibold transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                >
                  {{ contactEmail }}
                </p>
              </div>

              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-5 text-[var(--stackora-text-muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-600"
              />
            </a>

            <!-- Response Time -->
            <div class="flex items-center gap-3 px-1">
              <div
                class="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              >
                <UIcon name="i-lucide-clock-3" class="size-4" />
              </div>

              <div>
                <p class="text-sm font-semibold">We're happy to hear from you</p>
                <p class="mt-0.5 text-xs text-[var(--stackora-text-muted)]">
                  Send us a message anytime.
                </p>
              </div>
            </div>
          </div>

          <!-- Additional Note -->
          <div class="mt-6 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-5">
            <div class="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-sparkles" class="size-5" />
              <span class="font-semibold">Every idea matters.</span>
            </div>

            <p class="mt-2 text-sm leading-7 text-[var(--stackora-text-muted)]">
              Stackora is built to help developers and designers work better. Your
              feedback helps us create a better experience for everyone.
            </p>
          </div>
        </section>

        <!-- Right Contact Form -->
        <section
          class="rounded-3xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-6 shadow-sm sm:p-9"
        >
          <div
            class="flex flex-col justify-between gap-4 border-b border-[var(--stackora-border)] pb-6 sm:flex-row sm:items-start"
          >
            <div>
              <span
                class="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600 dark:text-emerald-400"
              >
                Send a message
              </span>

              <h2 class="mt-3 text-2xl font-bold tracking-tight">How can we help?</h2>

              <p class="mt-2 text-sm leading-7 text-[var(--stackora-text-muted)]">
                Fill in the details below and tell us what you need.
              </p>
            </div>

            <div
              class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            >
              <UIcon name="i-lucide-send" class="size-5" />
            </div>
          </div>

          <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
            <!-- Name & Email -->
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="mb-2 block text-sm font-semibold">
                  Your name
                </label>

                <UInput
                  id="contact-name"
                  v-model="name"
                  placeholder="John Doe"
                  icon="i-lucide-user"
                  size="xl"
                  class="w-full"
                  required
                />
              </div>

              <div>
                <label for="contact-email" class="mb-2 block text-sm font-semibold">
                  Email address
                </label>

                <UInput
                  id="contact-email"
                  v-model="email"
                  type="email"
                  placeholder="john@example.com"
                  icon="i-lucide-mail"
                  size="xl"
                  class="w-full"
                  required
                />
              </div>
            </div>

            <!-- Subject -->
            <div>
              <label for="contact-subject" class="mb-2 block text-sm font-semibold">
                Subject
              </label>

              <UInput
                id="contact-subject"
                v-model="subject"
                placeholder="How can we help you?"
                icon="i-lucide-pencil"
                size="xl"
                class="w-full"
                required
              />
            </div>

            <!-- Message -->
            <div>
              <label for="contact-message" class="mb-2 block text-sm font-semibold">
                Your message
              </label>

              <UTextarea
                id="contact-message"
                v-model="message"
                placeholder="Tell us more about your question or idea..."
                :rows="6"
                autoresize
                class="w-full"
                required
              />
            </div>

            <!-- Submit -->
            <div class="border-t border-[var(--stackora-border)] pt-6">
              <UButton
                type="submit"
                size="xl"
                trailing-icon="i-lucide-arrow-right"
                class="stackora-button w-full sm:w-auto"
              >
                Send Message
              </UButton>

              <p
                class="mt-4 flex items-start gap-2 text-xs leading-6 text-[var(--stackora-text-muted)]"
              >
                <UIcon name="i-lucide-info" class="mt-0.5 size-4 shrink-0" />
                This form opens your default email application. Your message will be
                addressed to {{ contactEmail }}.
              </p>
            </div>
          </form>
        </section>
      </div>
    </UContainer>
  </main>
</template>
