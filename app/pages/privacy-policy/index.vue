<script setup lang="ts">
useSeoMeta({
  title: "Privacy Policy | Stackora",
  description:
    "Learn how Stackora collects, uses, and protects your personal information.",
});

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    paragraphs: [
      "At Stackora, we value your privacy. This Privacy Policy explains how information may be collected, used, stored, and protected when you access or use our platform.",
      "By using Stackora, you acknowledge that you have read and understood this policy.",
    ],
  },
  {
    id: "information",
    title: "2. Information We May Collect",
    paragraphs: [
      "Depending on how you use Stackora, we may collect information that you voluntarily provide, such as your name, email address, and account details.",
      "We may also collect technical information, including browser type, device information, IP address, pages visited, and basic usage data.",
      "If you contact us, we may retain the information included in your message so that we can respond to your request.",
    ],
  },
  {
    id: "usage",
    title: "3. How We Use Your Information",
    paragraphs: [
      "We may use collected information to create and manage user accounts, provide platform functionality, respond to inquiries, improve our services, maintain security, and communicate important service updates.",
      "We may also use aggregated or anonymized usage information to understand how visitors interact with Stackora and improve the user experience.",
    ],
  },
  {
    id: "cookies",
    title: "4. Cookies & Similar Technologies",
    paragraphs: [
      "Stackora may use cookies or similar technologies to support essential website functionality, remember preferences, and understand platform usage.",
      "You can manage or disable cookies through your browser settings. Some features may not work as intended if essential cookies are disabled.",
    ],
  },
  {
    id: "sharing",
    title: "5. Information Sharing",
    paragraphs: [
      "We do not sell your personal information.",
      "We may share information with service providers who help us operate, maintain, or secure Stackora, where necessary and subject to appropriate safeguards.",
      "We may also disclose information when required by law, to protect our legal rights, or to address security and fraud concerns.",
    ],
  },
  {
    id: "security",
    title: "6. Data Security",
    paragraphs: [
      "We take reasonable technical and organizational measures to protect information against unauthorized access, alteration, disclosure, or destruction.",
      "However, no method of transmission or electronic storage is completely secure. We cannot guarantee absolute security of information transmitted through the internet.",
    ],
  },
  {
    id: "retention",
    title: "7. Data Retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including account management, service operation, legal compliance, and dispute resolution.",
      "Retention periods may vary depending on the type of information and applicable legal requirements.",
    ],
  },
  {
    id: "rights",
    title: "8. Your Privacy Rights",
    paragraphs: [
      "Depending on applicable law, you may have rights to request access to, correction of, deletion of, or restrictions on the processing of your personal information.",
      "You may also request information about how your data is used or withdraw consent where processing is based on consent.",
      "To submit a privacy-related request, please contact us through our Contact page. We may need to verify your identity before processing your request.",
    ],
  },
  {
    id: "third-party",
    title: "9. Third-Party Services & Links",
    paragraphs: [
      "Stackora may contain links to third-party websites or services. Those websites operate independently and have their own privacy policies.",
      "We are not responsible for the privacy practices, content, or security of third-party services. We encourage you to review their policies before providing personal information.",
    ],
  },
  {
    id: "children",
    title: "10. Children's Privacy",
    paragraphs: [
      "Stackora is not intended to knowingly collect personal information from children in violation of applicable laws.",
      "If you believe a child has provided personal information to us without appropriate authorization, please contact us so we can review the matter.",
    ],
  },
  {
    id: "changes",
    title: "11. Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy as our platform and services evolve. Any changes will be published on this page along with an updated revision date.",
      "We encourage you to review this page periodically to stay informed about how your information is handled.",
    ],
  },
  {
    id: "contact",
    title: "12. Contact Us",
    paragraphs: [
      "If you have questions, concerns, or requests regarding this Privacy Policy or your personal information, please reach out through our Contact page.",
    ],
  },
];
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
        <div class="relative py-5 sm:py-5">
          <div class="max-w-4xl">
            <div
              class="mt-10 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
            >
              <UIcon name="i-lucide-shield-check" class="size-4" />
              Privacy & security
            </div>

            <h1
              class="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Your data.
              <span class="text-emerald-600 dark:text-emerald-400"> Your trust. </span>
            </h1>

            <p
              class="mt-7 max-w-2xl text-base leading-8 text-[var(--stackora-text-muted)] sm:text-lg"
            >
              Your privacy matters to us. Here's how we collect, use, and protect your
              information while you explore Stackora.
            </p>

            <div
              class="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--stackora-text-muted)]"
            >
              <span class="inline-flex items-center gap-2">
                <UIcon name="i-lucide-calendar-days" class="size-4" />
                Last updated: December 23, 2026
              </span>
              <span
                class="hidden size-1 rounded-full bg-[var(--stackora-text-muted)] sm:block"
              />
              <span class="inline-flex items-center gap-2">
                <UIcon name="i-lucide-clock" class="size-4" />
                6 min read
              </span>
            </div>
          </div>

          <!-- Decorative element -->
          <div class="pointer-events-none absolute bottom-10 right-4 hidden lg:block">
            <div
              class="flex size-44 -rotate-12 items-center justify-center rounded-[2.5rem] border border-emerald-500/20 bg-emerald-500/5"
            >
              <UIcon
                name="i-lucide-shield-check"
                class="size-24 text-emerald-600/30 dark:text-emerald-400/30"
              />
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Privacy Highlights -->
    <UContainer>
      <div class="grid gap-4 py-10 sm:grid-cols-3">
        <div
          class="rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5 transition-all hover:-translate-y-1 hover:border-emerald-500/40"
        >
          <div
            class="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon name="i-lucide-lock-keyhole" class="size-5" />
          </div>
          <h3 class="mt-4 font-semibold">Data protection</h3>
          <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
            We take reasonable steps to protect your information.
          </p>
        </div>

        <div
          class="rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5 transition-all hover:-translate-y-1 hover:border-emerald-500/40"
        >
          <div
            class="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon name="i-lucide-eye" class="size-5" />
          </div>
          <h3 class="mt-4 font-semibold">Transparency</h3>
          <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
            Understand what information may be collected and why.
          </p>
        </div>

        <div
          class="rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5 transition-all hover:-translate-y-1 hover:border-emerald-500/40"
        >
          <div
            class="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <UIcon name="i-lucide-user-check" class="size-5" />
          </div>
          <h3 class="mt-4 font-semibold">Your control</h3>
          <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
            You can contact us regarding your personal information.
          </p>
        </div>
      </div>
    </UContainer>

    <!-- Main Content -->
    <UContainer>
      <div
        class="grid gap-14 pb-16 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20 lg:pb-24"
      >
        <!-- Table of Contents -->
        <aside class="h-fit lg:sticky lg:top-28">
          <div
            class="rounded-2xl border border-[var(--stackora-border)] bg-[var(--stackora-surface)] p-5"
          >
            <p
              class="text-xs font-bold uppercase tracking-[0.15em] text-[var(--stackora-text-muted)]"
            >
              In this article
            </p>

            <nav class="mt-5 flex flex-col gap-1">
              <a
                v-for="(section, index) in sections"
                :key="section.id"
                :href="`#${section.id}`"
                class="group flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--stackora-text-muted)] transition-all hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <span class="mt-0.5 text-xs font-mono opacity-50">
                  {{ String(index + 1).padStart(2, "0") }}
                </span>
                <span class="leading-5">{{
                  section.title.replace(/^\d+\.\s*/, "")
                }}</span>
              </a>
            </nav>
          </div>

          <div class="mt-5 rounded-2xl bg-emerald-500/5 p-5">
            <UIcon
              name="i-lucide-shield-check"
              class="size-6 text-emerald-600 dark:text-emerald-400"
            />
            <h3 class="mt-3 font-semibold">Your privacy matters.</h3>
            <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
              Have concerns about your data? Let us know.
            </p>
            <NuxtLink
              to="/contact"
              class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400"
            >
              Contact us
              <UIcon name="i-lucide-arrow-up-right" class="size-4" />
            </NuxtLink>
          </div>
        </aside>

        <!-- Article -->
        <article class="min-w-0">
          <!-- Introduction -->
          <div class="mb-14 border-l-2 border-emerald-500 pl-6 sm:pl-8">
            <span
              class="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600 dark:text-emerald-400"
            >
              Your privacy, our responsibility
            </span>
            <h2 class="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              A little transparency goes a long way.
            </h2>
            <p
              class="mt-4 max-w-2xl text-base leading-8 text-[var(--stackora-text-muted)]"
            >
              We believe that trust starts with transparency. This policy explains the
              information we may collect and how we handle it when you interact with
              Stackora.
            </p>
          </div>

          <!-- Sections -->
          <div class="space-y-0">
            <section
              v-for="(section, index) in sections"
              :id="section.id"
              :key="section.id"
              class="group scroll-mt-32 border-t border-[var(--stackora-border)] py-10 sm:py-12"
            >
              <div class="grid gap-5 sm:grid-cols-[65px_minmax(0,1fr)] sm:gap-8">
                <div>
                  <span
                    class="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 font-mono text-sm font-bold text-emerald-600 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:text-emerald-400"
                  >
                    {{ String(index + 1).padStart(2, "0") }}
                  </span>
                </div>

                <div>
                  <h2 class="text-xl font-bold tracking-tight sm:text-2xl">
                    {{ section.title.replace(/^\d+\.\s*/, "") }}
                  </h2>

                  <div class="mt-5 space-y-4">
                    <p
                      v-for="(paragraph, paragraphIndex) in section.paragraphs"
                      :key="paragraphIndex"
                      class="max-w-3xl text-sm leading-8 text-[var(--stackora-text-muted)] sm:text-base"
                    >
                      {{ paragraph }}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- Bottom CTA -->
          <div
            class="mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-600 p-8 text-white sm:p-10"
          >
            <div
              class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div class="max-w-lg">
                <UIcon name="i-lucide-shield-check" class="size-8 text-emerald-100" />
                <h2 class="mt-4 text-2xl font-bold">We're here to help.</h2>
                <p class="mt-2 text-sm leading-7 text-emerald-50/80">
                  If you have any questions about your personal information, our team is
                  ready to listen.
                </p>
              </div>

              <UButton
                to="/contact"
                color="neutral"
                variant="solid"
                trailing-icon="i-lucide-arrow-up-right"
                class="shrink-0 bg-white font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                Contact us
              </UButton>
            </div>
          </div>
        </article>
      </div>
    </UContainer>
  </main>
</template>
