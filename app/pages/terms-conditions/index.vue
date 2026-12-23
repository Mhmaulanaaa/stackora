<script setup lang="ts">
useSeoMeta({
  title: "Terms & Conditions | Stackora",
  description: "Read the terms and conditions for using the Stackora platform.",
});

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using Stackora, you agree to comply with these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using the platform.",
      "These terms apply to all visitors, registered users, and anyone accessing or using Stackora services.",
    ],
  },
  {
    id: "platform",
    title: "2. About Stackora",
    paragraphs: [
      "Stackora is a digital marketplace that provides website templates, UI kits, starter kits, and other developer resources.",
      "We curate and publish digital products to help developers and designers build projects more efficiently. Product availability, features, and descriptions may change over time.",
    ],
  },
  {
    id: "accounts",
    title: "3. User Accounts",
    paragraphs: [
      "Some features may require you to create an account. You agree to provide accurate information and keep your account credentials secure.",
      "You are responsible for activities performed through your account. Please notify us if you suspect unauthorized access or misuse of your account.",
      "Stackora reserves the right to suspend or restrict accounts that violate these terms or misuse the platform.",
    ],
  },
  {
    id: "products",
    title: "4. Digital Products",
    paragraphs: [
      "Products displayed on Stackora may include free and premium digital resources. Product descriptions, screenshots, technologies, and features are provided to help users evaluate each product.",
      "Free products may be accessed or downloaded according to their stated availability and license terms.",
      "Premium products may be displayed before purchasing functionality becomes available. A product being listed as Premium does not mean that checkout or delivery is currently supported.",
      "We make reasonable efforts to keep product information accurate, but we do not guarantee that every product will be compatible with every environment or project.",
    ],
  },
  {
    id: "license",
    title: "5. Product License & Usage",
    paragraphs: [
      "Each digital product may have its own license or usage conditions. You are responsible for reviewing and complying with the applicable license before using, modifying, or distributing a product.",
      "Unless explicitly permitted by the applicable license, you must not redistribute, resell, sublicense, or make a product available as a standalone downloadable resource.",
      "Purchasing or accessing a product does not automatically transfer ownership of its intellectual property to you.",
    ],
  },
  {
    id: "intellectual-property",
    title: "6. Intellectual Property",
    paragraphs: [
      "The Stackora name, branding, website design, platform content, and original materials are owned by Stackora or their respective rights holders.",
      "Digital products may contain intellectual property belonging to their original creators or licensors. Nothing in these terms grants rights beyond those expressly provided by the applicable license.",
      "You must not copy, reproduce, or use Stackora branding or platform materials in a way that implies an unauthorized affiliation or endorsement.",
    ],
  },
  {
    id: "prohibited",
    title: "7. Prohibited Activities",
    paragraphs: [
      "You agree not to misuse Stackora, interfere with its operation, attempt unauthorized access, distribute malicious code, or use the platform for unlawful purposes.",
      "You must not misrepresent your identity, infringe intellectual property rights, or attempt to bypass access restrictions or platform security measures.",
    ],
  },
  {
    id: "availability",
    title: "8. Platform Availability",
    paragraphs: [
      "We aim to keep Stackora available and functioning properly. However, we do not guarantee uninterrupted access and may temporarily modify, suspend, or discontinue features for maintenance, security, or operational reasons.",
      "We may update product listings, platform functionality, and these terms as Stackora evolves.",
    ],
  },
  {
    id: "liability",
    title: "9. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Stackora is not liable for indirect, incidental, or consequential damages resulting from the use of, or inability to use, the platform or its products.",
      "You are responsible for evaluating whether a digital product meets your technical requirements before using it in a project.",
      "Nothing in these terms excludes liability that cannot legally be excluded under applicable law.",
    ],
  },
  {
    id: "changes",
    title: "10. Changes to These Terms",
    paragraphs: [
      "We may revise these Terms & Conditions from time to time. Updated terms will be published on this page with a revised update date.",
      "Your continued use of Stackora after updated terms become effective indicates your acceptance of the revised terms, to the extent permitted by applicable law.",
    ],
  },
  {
    id: "contact",
    title: "11. Contact Us",
    paragraphs: [
      "If you have questions about these Terms & Conditions, please contact us through our Contact page.",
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
        <div class="relative py-10 sm:py-10">
          <div class="max-w-4xl">
            <div
              class="mt-10 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
            >
              <UIcon name="i-lucide-file-text" class="size-4" />
              Legal information
            </div>

            <h1
              class="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl"
            >
              The rules of
              <span class="text-emerald-600 dark:text-emerald-400">
                building better.
              </span>
            </h1>

            <p
              class="mt-7 max-w-2xl text-base leading-8 text-[var(--stackora-text-muted)] sm:text-lg"
            >
              Everything you need to know about using Stackora, accessing digital
              products, and making the most of our platform.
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
                5 min read
              </span>
            </div>
          </div>

          <!-- Decorative element -->
          <div class="pointer-events-none absolute bottom-10 right-4 hidden lg:block">
            <div
              class="flex size-44 rotate-12 items-center justify-center rounded-[2.5rem] border border-emerald-500/20 bg-emerald-500/5"
            >
              <UIcon
                name="i-lucide-scale"
                class="size-24 text-emerald-600/30 dark:text-emerald-400/30"
              />
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Main Content -->
    <UContainer>
      <div
        class="grid gap-14 py-16 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20 lg:py-24"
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
                v-for="section in sections"
                :key="section.id"
                :href="`#${section.id}`"
                class="group flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--stackora-text-muted)] transition-all hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <span class="mt-0.5 text-xs font-mono opacity-50">
                  {{ String(sections.indexOf(section) + 1).padStart(2, "0") }}
                </span>
                <span class="leading-5">{{
                  section.title.replace(/^\d+\.\s*/, "")
                }}</span>
              </a>
            </nav>
          </div>

          <div class="mt-5 rounded-2xl bg-emerald-500/5 p-5">
            <UIcon
              name="i-lucide-message-circle"
              class="size-6 text-emerald-600 dark:text-emerald-400"
            />
            <h3 class="mt-3 font-semibold">Need clarification?</h3>
            <p class="mt-2 text-sm leading-6 text-[var(--stackora-text-muted)]">
              Have questions about our terms? We're happy to help.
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
              Before you get started
            </span>
            <h2 class="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome to Stackora.
            </h2>
            <p
              class="mt-4 max-w-2xl text-base leading-8 text-[var(--stackora-text-muted)]"
            >
              We're glad you're here. These terms are designed to keep our marketplace
              transparent, fair, and helpful for everyone. Please take a moment to
              understand how Stackora works.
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
                <UIcon name="i-lucide-messages-square" class="size-8 text-emerald-100" />
                <h2 class="mt-4 text-2xl font-bold">Still have questions?</h2>
                <p class="mt-2 text-sm leading-7 text-emerald-50/80">
                  If something isn't clear, reach out to our team. We're here to help you
                  understand our platform.
                </p>
              </div>

              <UButton
                to="/contact"
                color="neutral"
                variant="solid"
                trailing-icon="i-lucide-arrow-up-right"
                class="shrink-0 bg-white font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                Get in touch
              </UButton>
            </div>
          </div>
        </article>
      </div>
    </UContainer>
  </main>
</template>
