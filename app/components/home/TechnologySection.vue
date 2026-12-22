<script setup lang="ts">
const technologies = [
  {
    name: "HTML5",
    icon: "i-simple-icons-html5",
    color: "#E34F26",
  },
  {
    name: "Vue.js",
    icon: "i-simple-icons-vuedotjs",
    color: "#4FC08D",
  },
  {
    name: "Nuxt",
    icon: "i-simple-icons-nuxt",
    color: "#00DC82",
  },
  {
    name: "Next.js",
    icon: "i-simple-icons-nextdotjs",
    color: "currentColor",
  },
  {
    name: "NestJS",
    icon: "i-simple-icons-nestjs",
    color: "#E0234E",
  },
  {
    name: "TypeScript",
    icon: "i-simple-icons-typescript",
    color: "#3178C6",
  },
  {
    name: "Sass",
    icon: "i-simple-icons-sass",
    color: "#CC6699",
  },
  {
    name: "Tailwind CSS",
    icon: "i-simple-icons-tailwindcss",
    color: "#06B6D4",
  },
];

const exploreTechnology = (technology: string) => {
  navigateTo({
    path: "/explore",
    query: { technology },
  });
};
</script>

<template>
  <section class="technology-section relative overflow-hidden py-16 md:py-20">
    <UContainer>
      <div class="mx-auto max-w-5xl">
        <!-- Section Heading -->
        <div class="mb-10 text-center">
          <p
            class="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400"
          >
            Built for your stack
          </p>

          <h2
            class="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Technologies you love.
            <span class="text-emerald-600 dark:text-emerald-400">
              All in one place.
            </span>
          </h2>

          <p
            class="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400 sm:text-base"
          >
            Discover ready-to-use resources built with the tools you already know and
            love.
          </p>
        </div>

        <!-- Technology Marquee -->
        <div class="technology-marquee relative" aria-label="Supported technologies">
          <div class="technology-track">
            <div
              v-for="group in 2"
              :key="group"
              class="technology-group"
              :aria-hidden="group === 2 ? 'true' : undefined"
            >
              <button
                v-for="technology in technologies"
                :key="technology.name"
                type="button"
                class="technology-item group"
                :tabindex="group === 2 ? -1 : 0"
                @click="exploreTechnology(technology.name)"
              >
                <UIcon
                  :name="technology.icon"
                  class="size-7 shrink-0 transition-transform duration-300 group-hover:scale-110"
                  :style="{ color: technology.color }"
                />

                <span
                  class="whitespace-nowrap text-sm font-semibold text-slate-600 transition-colors group-hover:text-emerald-600 dark:text-slate-300 dark:group-hover:text-emerald-400"
                >
                  {{ technology.name }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Supporting Text -->
        <p class="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
          And more technologies are coming soon.
        </p>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.technology-marquee {
  overflow: hidden;
  width: 100%;
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    black 8%,
    black 92%,
    transparent
  );
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}

.technology-track {
  display: flex;
  width: max-content;
  animation: technology-scroll 35s linear infinite;
}

.technology-group {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 3rem;
  padding-right: 3rem;
}

.technology-item {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  cursor: pointer;
  outline: none;
}

.technology-item:focus-visible {
  border-radius: 0.5rem;
  outline: 2px solid #10b981;
  outline-offset: 6px;
}

.technology-marquee:hover .technology-track {
  animation-play-state: paused;
}

@keyframes technology-scroll {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .technology-track {
    animation: none;
  }

  .technology-marquee {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }
}
</style>
