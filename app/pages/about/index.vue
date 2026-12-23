<script setup lang="ts">
const values = [
  {
    number: "01",
    title: "Quality First",
    description:
      "We believe great digital products should be thoughtfully designed, carefully crafted, and genuinely useful.",
    icon: "i-lucide-gem",
  },
  {
    number: "02",
    title: "Built for Creators",
    description:
      "We make it easier for developers, designers, and creators to focus on building instead of starting from scratch.",
    icon: "i-lucide-code-2",
  },
  {
    number: "03",
    title: "Simple & Practical",
    description:
      "No unnecessary complexity. Just practical resources that help turn ideas into real products.",
    icon: "i-lucide-lightbulb",
  },
  {
    number: "04",
    title: "Always Evolving",
    description:
      "Technology moves fast. We aim to grow alongside the people and communities building with it.",
    icon: "i-lucide-trending-up",
  },
];

const steps = [
  {
    number: "01",
    title: "Explore",
    description:
      "Discover curated templates, UI kits, and developer resources across different technologies.",
    icon: "i-lucide-search",
  },
  {
    number: "02",
    title: "Find Your Fit",
    description:
      "Compare categories and technologies to find resources that match your project needs.",
    icon: "i-lucide-mouse-pointer-click",
  },
  {
    number: "03",
    title: "Start Building",
    description:
      "Use the right resources as a foundation and spend more time bringing your ideas to life.",
    icon: "i-lucide-rocket",
  },
];

const audiences = [
  {
    title: "Developers",
    description: "Spend less time setting up and more time writing meaningful code.",
    icon: "i-lucide-terminal",
  },
  {
    title: "Designers",
    description: "Find interface inspiration and reusable design resources.",
    icon: "i-lucide-palette",
  },
  {
    title: "Startups",
    description: "Move from an early idea to a working product faster.",
    icon: "i-lucide-rocket",
  },
  {
    title: "Agencies",
    description: "Build a stronger workflow with practical digital resources.",
    icon: "i-lucide-building-2",
  },
];

useSeoMeta({
  title: "Stackora - About Us",
});
</script>

<template>
  <main class="about-page">
    <UContainer>
      <!-- HERO -->
      <section class="about-hero">
        <div class="about-hero-copy">
          <div class="about-eyebrow">
            <span />
            GET TO KNOW STACKORA
          </div>

          <h1>
            Great ideas deserve
            <span>a better starting point.</span>
          </h1>

          <p>
            Stackora is a curated digital marketplace built to help developers, designers,
            and creators discover the resources they need to build better products and
            launch faster.
          </p>

          <div class="about-hero-actions">
            <UButton
              to="/explore"
              color="primary"
              size="xl"
              trailing-icon="i-lucide-arrow-up-right"
              class="stackora-button px-7"
            >
              Explore Marketplace
            </UButton>

            <a href="#our-story" class="about-text-link">
              Discover our story
              <UIcon name="i-lucide-arrow-down" />
            </a>
          </div>
        </div>

        <div class="about-hero-visual">
          <div class="about-visual-glow" />

          <div class="about-visual-orbit orbit-a" />
          <div class="about-visual-orbit orbit-b" />

          <div class="about-brand-card">
            <div class="about-brand-card-top">
              <div class="about-brand-mark">S</div>
              <span>STACKORA / EST. 2026</span>
            </div>

            <div class="about-brand-card-center">
              <span>BUILD BETTER.</span>
              <strong>Launch<br />Faster.</strong>
              <div class="about-brand-underline" />
            </div>

            <div class="about-brand-card-bottom">
              <span>CURATED DIGITAL RESOURCES</span>
              <UIcon name="i-lucide-arrow-up-right" />
            </div>
          </div>

          <div class="about-floating-item about-floating-top">
            <span class="about-floating-icon">
              <UIcon name="i-lucide-sparkles" />
            </span>
            <div>
              <strong>Curated resources</strong>
              <small>Made for creators</small>
            </div>
          </div>

          <div class="about-floating-item about-floating-bottom">
            <UIcon name="i-lucide-code-2" />
            <span>Build with confidence.</span>
          </div>
        </div>
      </section>

      <!-- BRAND INTRODUCTION -->
      <section id="our-story" class="about-story">
        <div class="about-story-label">
          <span class="about-section-number">01 / OUR STORY</span>
          <div class="about-section-line" />
        </div>

        <div class="about-story-grid">
          <div>
            <span class="about-section-eyebrow">WHY STACKORA EXISTS</span>
            <h2>
              Building something great
              <span>shouldn't start from zero.</span>
            </h2>
          </div>

          <div class="about-story-description">
            <p>
              Every great digital product starts with an idea. But turning that idea into
              reality often takes time, effort, and the right tools.
            </p>

            <p>
              Stackora was created around a simple belief: people should have easier
              access to quality digital resources so they can spend less time rebuilding
              the basics and more time creating meaningful experiences.
            </p>

            <p>
              From website templates to UI kits and developer resources, Stackora brings
              useful digital products together in one place.
            </p>
          </div>
        </div>
      </section>

      <!-- MISSION & VISION -->
      <section class="about-purpose">
        <div class="about-purpose-card about-mission">
          <div class="about-purpose-icon">
            <UIcon name="i-lucide-target" />
          </div>

          <span>OUR MISSION</span>

          <h2>
            Make building digital products
            <em>simpler and faster.</em>
          </h2>

          <p>
            Provide accessible, practical, and thoughtfully curated resources that empower
            creators to turn their ideas into reality.
          </p>

          <div class="about-purpose-decoration mission-decoration">
            <UIcon name="i-lucide-target" />
          </div>
        </div>

        <div class="about-purpose-card about-vision">
          <div class="about-purpose-icon">
            <UIcon name="i-lucide-telescope" />
          </div>

          <span>OUR VISION</span>

          <h2>
            A better starting point
            <em>for every digital idea.</em>
          </h2>

          <p>
            Become a trusted destination for discovering digital resources that inspire
            creativity, encourage innovation, and accelerate the way people build.
          </p>

          <div class="about-purpose-decoration vision-decoration">
            <UIcon name="i-lucide-orbit" />
          </div>
        </div>
      </section>

      <!-- VALUES -->
      <section class="about-values">
        <div class="about-section-header">
          <div>
            <span class="about-section-eyebrow">WHAT WE BELIEVE IN</span>
            <h2>Our values shape everything.</h2>
            <p>The principles behind every resource we bring to Stackora.</p>
          </div>

          <span class="about-section-number">02 / OUR VALUES</span>
        </div>

        <div class="about-values-grid">
          <article v-for="value in values" :key="value.number" class="about-value-card">
            <div class="about-value-top">
              <div class="about-value-icon">
                <UIcon :name="value.icon" />
              </div>
              <span>{{ value.number }}</span>
            </div>

            <h3>{{ value.title }}</h3>
            <p>{{ value.description }}</p>

            <div class="about-value-bottom">
              <span />
            </div>
          </article>
        </div>
      </section>

      <!-- WHO WE SERVE -->
      <section class="about-audience">
        <div class="about-audience-heading">
          <span class="about-section-eyebrow">MADE FOR PEOPLE WHO BUILD</span>
          <h2>Who is Stackora for?</h2>
          <p>
            Whether you're building your first project or delivering products for clients,
            there's something here to help you move forward.
          </p>
        </div>

        <div class="about-audience-grid">
          <article
            v-for="audience in audiences"
            :key="audience.title"
            class="about-audience-card"
          >
            <div class="about-audience-icon">
              <UIcon :name="audience.icon" />
            </div>

            <div>
              <h3>{{ audience.title }}</h3>
              <p>{{ audience.description }}</p>
            </div>

            <UIcon name="i-lucide-arrow-up-right" class="about-audience-arrow" />
          </article>
        </div>
      </section>

      <!-- HOW IT WORKS -->
      <section class="about-how">
        <div class="about-section-header">
          <div>
            <span class="about-section-eyebrow">A SIMPLE WAY FORWARD</span>
            <h2>From discovery to creation.</h2>
            <p>Finding the right starting point doesn't have to be complicated.</p>
          </div>

          <span class="about-section-number">03 / HOW IT WORKS</span>
        </div>

        <div class="about-steps">
          <article v-for="(step, index) in steps" :key="step.number" class="about-step">
            <div class="about-step-top">
              <div class="about-step-icon">
                <UIcon :name="step.icon" />
              </div>

              <span>{{ step.number }}</span>
            </div>

            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>

            <div v-if="index !== steps.length - 1" class="about-step-connector">
              <UIcon name="i-lucide-arrow-right" />
            </div>
          </article>
        </div>
      </section>

      <!-- FINAL CTA -->
      <section class="about-cta">
        <div class="about-cta-content">
          <span>YOUR NEXT IDEA STARTS HERE</span>

          <h2>
            Build better.
            <br />
            Launch faster.
          </h2>

          <p>
            Discover the resources that help turn your next big idea into something real.
          </p>

          <UButton
            to="/explore"
            color="neutral"
            size="xl"
            trailing-icon="i-lucide-arrow-up-right"
            class="stackora-button px-7"
          >
            Explore Stackora
          </UButton>
        </div>

        <div class="about-cta-art">
          <div class="about-cta-ring ring-one" />
          <div class="about-cta-ring ring-two" />
          <div class="about-cta-ring ring-three" />

          <div class="about-cta-logo">S</div>
        </div>
      </section>
    </UContainer>
  </main>
</template>

<style scoped>
.about-page {
  overflow: hidden;
  color: var(--stackora-text);
}

/* SHARED */
.about-section-eyebrow {
  color: #059669;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.about-section-number {
  flex-shrink: 0;
  color: var(--stackora-text-muted);
  font-family: monospace;
  font-size: 10px;
  letter-spacing: 0.08em;
}

/* HERO */
.about-hero {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 45px;
  min-height: 560px;
  padding: 75px 0 85px;
}

.about-hero-copy {
  position: relative;
  z-index: 2;
}

.about-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #059669;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.17em;
}

.about-eyebrow span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.12);
}

.about-hero h1 {
  max-width: 620px;
  margin-top: 24px;
  font-size: clamp(44px, 5.4vw, 68px);
  font-weight: 850;
  line-height: 1.06;
  letter-spacing: -0.065em;
}

.about-hero h1 span {
  display: block;
  color: #059669;
}

.about-hero-copy > p {
  max-width: 510px;
  margin-top: 24px;
  color: var(--stackora-text-muted);
  font-size: 14px;
  line-height: 1.9;
}

.about-hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 32px;
}

.about-text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--stackora-text-muted);
  font-size: 12px;
  font-weight: 650;
  transition: color 0.2s ease;
}

.about-text-link:hover {
  color: #059669;
}

/* HERO VISUAL */
.about-hero-visual {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 390px;
  align-items: center;
  justify-content: center;
}

.about-visual-glow {
  position: absolute;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.16);
  filter: blur(75px);
}

.about-visual-orbit {
  position: absolute;
  width: 340px;
  height: 340px;
  border: 1px solid rgba(16, 185, 129, 0.18);
  border-radius: 50%;
}

.orbit-a {
  transform: scale(1.12);
}

.orbit-b {
  transform: scale(0.78);
}

.about-brand-card {
  position: relative;
  z-index: 1;
  display: flex;
  width: 100%;
  max-width: 390px;
  min-height: 300px;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  padding: 25px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 19px;
  background: radial-gradient(
      circle at 100% 100%,
      rgba(52, 211, 153, 0.28),
      transparent 48%
    ),
    linear-gradient(145deg, #064e3b, #047857 65%, #0f766e);
  color: white;
  box-shadow: 0 28px 65px rgba(4, 120, 87, 0.24);
  transform: rotate(-4deg);
}

.about-brand-card-top,
.about-brand-card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.about-brand-mark {
  display: flex;
  width: 37px;
  height: 37px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  font-size: 20px;
  font-weight: 850;
}

.about-brand-card-top > span,
.about-brand-card-bottom > span {
  color: rgba(255, 255, 255, 0.65);
  font-size: 8px;
  font-weight: 750;
  letter-spacing: 0.13em;
}

.about-brand-card-center > span {
  color: #a7f3d0;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.19em;
}

.about-brand-card-center strong {
  display: block;
  margin-top: 10px;
  font-size: 49px;
  font-weight: 850;
  line-height: 0.98;
  letter-spacing: -0.065em;
}

.about-brand-underline {
  width: 45px;
  height: 4px;
  margin-top: 17px;
  border-radius: 10px;
  background: #6ee7b7;
}

.about-brand-card-bottom {
  padding-top: 17px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}

.about-brand-card-bottom svg {
  width: 16px;
  height: 16px;
  color: #a7f3d0;
}

.about-floating-item {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 15px;
  border: 1px solid var(--stackora-border);
  border-radius: 12px;
  background: var(--stackora-surface);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.1);
  color: var(--stackora-text);
  font-size: 10px;
  font-weight: 700;
}

.about-floating-top {
  top: 45px;
  right: -4px;
}

.about-floating-bottom {
  bottom: 36px;
  left: -5px;
}

.about-floating-bottom > svg {
  color: #059669;
}

.about-floating-icon {
  display: flex;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: #d1fae5;
  color: #047857;
}

.about-floating-item div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.about-floating-item small {
  color: var(--stackora-text-muted);
  font-size: 9px;
  font-weight: 400;
}

/* STORY */
.about-story {
  padding: 75px 0;
  border-top: 1px solid var(--stackora-border);
  border-bottom: 1px solid var(--stackora-border);
}

.about-story-label {
  display: flex;
  align-items: center;
  gap: 20px;
}

.about-section-line {
  width: 75px;
  height: 1px;
  background: var(--stackora-border);
}

.about-story-grid {
  display: grid;
  grid-template-columns: 1fr 0.85fr;
  gap: 90px;
  margin-top: 40px;
}

.about-story-grid h2,
.about-section-header h2,
.about-audience-heading h2 {
  margin-top: 13px;
  font-size: clamp(30px, 3.5vw, 43px);
  font-weight: 820;
  line-height: 1.15;
  letter-spacing: -0.055em;
}

.about-story-grid h2 span {
  display: block;
  color: #059669;
}

.about-story-description {
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: var(--stackora-text-muted);
  font-size: 13px;
  line-height: 1.95;
}

/* MISSION / VISION */
.about-purpose {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  padding-top: 75px;
}

.about-purpose-card {
  position: relative;
  min-height: 315px;
  overflow: hidden;
  padding: 33px;
  border: 1px solid var(--stackora-border);
  border-radius: 17px;
  background: var(--stackora-surface);
}

.about-mission {
  background: radial-gradient(
      circle at 100% 100%,
      rgba(16, 185, 129, 0.1),
      transparent 50%
    ),
    var(--stackora-surface);
}

.about-vision {
  background: radial-gradient(
      circle at 100% 100%,
      rgba(99, 102, 241, 0.1),
      transparent 50%
    ),
    var(--stackora-surface);
}

.about-purpose-icon {
  display: flex;
  width: 45px;
  height: 45px;
  align-items: center;
  justify-content: center;
  margin-bottom: 28px;
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 12px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  font-size: 21px;
}

.about-purpose-card > span {
  color: #059669;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.about-purpose-card h2 {
  position: relative;
  z-index: 1;
  max-width: 410px;
  margin-top: 12px;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.045em;
}

.about-purpose-card h2 em {
  color: #059669;
  font-style: normal;
}

.about-purpose-card p {
  position: relative;
  z-index: 1;
  max-width: 420px;
  margin-top: 14px;
  color: var(--stackora-text-muted);
  font-size: 12px;
  line-height: 1.8;
}

.about-purpose-decoration {
  position: absolute;
  right: -25px;
  bottom: -35px;
  color: #10b981;
  opacity: 0.07;
}

.about-purpose-decoration svg {
  width: 180px;
  height: 180px;
}

.vision-decoration {
  color: #818cf8;
}

/* VALUES */
.about-values {
  padding-top: 100px;
}

.about-section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 27px;
}

.about-section-header h2 {
  font-size: 31px;
}

.about-section-header p {
  margin-top: 10px;
  color: var(--stackora-text-muted);
  font-size: 12px;
}

.about-values-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 13px;
}

.about-value-card {
  display: flex;
  min-height: 245px;
  flex-direction: column;
  padding: 21px;
  border: 1px solid var(--stackora-border);
  border-radius: 14px;
  background: var(--stackora-surface);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.about-value-card:hover {
  transform: translateY(-4px);
  border-color: rgba(16, 185, 129, 0.5);
}

.about-value-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.about-value-icon {
  display: flex;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  font-size: 20px;
}

.about-value-top > span {
  color: var(--stackora-text-muted);
  font-family: monospace;
  font-size: 10px;
}

.about-value-card h3 {
  margin-top: 27px;
  font-size: 15px;
  font-weight: 800;
}

.about-value-card p {
  margin-top: 9px;
  color: var(--stackora-text-muted);
  font-size: 11px;
  line-height: 1.8;
}

.about-value-bottom {
  width: 30px;
  height: 3px;
  margin-top: auto;
  padding-top: 20px;
  box-sizing: content-box;
}

.about-value-bottom span {
  display: block;
  width: 100%;
  height: 3px;
  border-radius: 5px;
  background: #10b981;
}

/* AUDIENCE */
.about-audience {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 70px;
  padding-top: 110px;
}

.about-audience-heading h2 {
  font-size: 34px;
}

.about-audience-heading > p {
  max-width: 340px;
  margin-top: 14px;
  color: var(--stackora-text-muted);
  font-size: 12px;
  line-height: 1.9;
}

.about-audience-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.about-audience-card {
  position: relative;
  display: flex;
  min-width: 0;
  align-items: flex-start;
  gap: 13px;
  padding: 19px 16px;
  border: 1px solid var(--stackora-border);
  border-radius: 13px;
  background: var(--stackora-surface);
  transition: border-color 0.2s ease;
}

.about-audience-card:hover {
  border-color: rgba(16, 185, 129, 0.55);
}

.about-audience-icon {
  display: flex;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  font-size: 18px;
}

.about-audience-card h3 {
  font-size: 12px;
  font-weight: 800;
}

.about-audience-card p {
  margin-top: 6px;
  color: var(--stackora-text-muted);
  font-size: 10px;
  line-height: 1.7;
}

.about-audience-arrow {
  position: absolute;
  top: 17px;
  right: 13px;
  width: 13px;
  height: 13px;
  color: var(--stackora-text-muted);
}

/* HOW IT WORKS */
.about-how {
  padding-top: 110px;
}

.about-steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
}

.about-step {
  position: relative;
  min-height: 205px;
  padding: 23px;
  border: 1px solid var(--stackora-border);
  border-radius: 15px;
  background: var(--stackora-surface);
}

.about-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.about-step-icon {
  display: flex;
  width: 43px;
  height: 43px;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  font-size: 20px;
}

.about-step-top > span {
  color: var(--stackora-text-muted);
  font-family: monospace;
  font-size: 11px;
}

.about-step h3 {
  margin-top: 24px;
  font-size: 16px;
  font-weight: 800;
}

.about-step p {
  max-width: 290px;
  margin-top: 8px;
  color: var(--stackora-text-muted);
  font-size: 11px;
  line-height: 1.8;
}

.about-step-connector {
  position: absolute;
  top: 40px;
  right: -27px;
  z-index: 2;
  display: flex;
  width: 35px;
  height: 35px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--stackora-border);
  border-radius: 50%;
  background: var(--stackora-surface);
  color: #059669;
}

/* CTA */
.about-cta {
  position: relative;
  display: flex;
  min-height: 350px;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  overflow: hidden;
  margin-top: 100px;
  margin-bottom: 75px;
  padding: 45px 55px;
  border-radius: 20px;
  background: linear-gradient(115deg, #064e3b, #047857 65%, #0f766e);
  color: white;
}

.about-cta-content {
  position: relative;
  z-index: 2;
}

.about-cta-content > span {
  color: #a7f3d0;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.17em;
}

.about-cta h2 {
  margin-top: 15px;
  font-size: clamp(38px, 4vw, 53px);
  font-weight: 850;
  line-height: 1.05;
  letter-spacing: -0.06em;
}

.about-cta p {
  max-width: 390px;
  margin-top: 15px;
  margin-bottom: 23px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 12px;
  line-height: 1.8;
}

.about-cta-art {
  position: relative;
  display: flex;
  width: 310px;
  height: 270px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
}

.about-cta-ring {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 50%;
}

.ring-one {
  width: 150px;
  height: 150px;
}

.ring-two {
  width: 220px;
  height: 220px;
}

.ring-three {
  width: 290px;
  height: 290px;
}

.about-cta-logo {
  position: relative;
  display: flex;
  width: 90px;
  height: 90px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.12);
  font-size: 55px;
  font-weight: 900;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
}

/* DARK MODE */
.dark .about-brand-card {
  box-shadow: 0 28px 65px rgba(0, 0, 0, 0.35);
}

.dark .about-purpose-card,
.dark .about-value-card,
.dark .about-audience-card,
.dark .about-step {
  background-color: var(--stackora-surface);
}

.dark .about-floating-item {
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
}

/* RESPONSIVE */
@media (max-width: 1023px) {
  .about-hero {
    gap: 20px;
  }

  .about-hero h1 {
    font-size: 49px;
  }

  .about-values-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .about-story-grid {
    gap: 45px;
  }

  .about-audience {
    gap: 35px;
  }
}

@media (max-width: 767px) {
  .about-hero {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 55px 0 65px;
  }

  .about-hero h1 {
    font-size: clamp(41px, 10vw, 55px);
  }

  .about-hero-copy > p {
    font-size: 13px;
  }

  .about-hero-visual {
    min-height: 340px;
    margin: 0 5px;
  }

  .about-brand-card {
    max-width: 330px;
    min-height: 265px;
  }

  .about-brand-card-center strong {
    font-size: 42px;
  }

  .about-floating-top {
    top: 20px;
    right: -5px;
  }

  .about-floating-bottom {
    bottom: 15px;
    left: -5px;
  }

  .about-story {
    padding: 55px 0;
  }

  .about-story-grid {
    grid-template-columns: 1fr;
    gap: 25px;
    margin-top: 28px;
  }

  .about-story-grid h2 {
    font-size: 33px;
  }

  .about-purpose {
    grid-template-columns: 1fr;
    padding-top: 55px;
  }

  .about-purpose-card {
    min-height: 290px;
    padding: 26px;
  }

  .about-purpose-card h2 {
    font-size: 25px;
  }

  .about-values {
    padding-top: 70px;
  }

  .about-section-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .about-section-header h2 {
    font-size: 27px;
  }

  .about-values-grid {
    grid-template-columns: 1fr;
  }

  .about-value-card {
    min-height: 205px;
  }

  .about-audience {
    grid-template-columns: 1fr;
    gap: 27px;
    padding-top: 75px;
  }

  .about-audience-heading h2 {
    font-size: 30px;
  }

  .about-audience-grid {
    grid-template-columns: 1fr;
  }

  .about-how {
    padding-top: 75px;
  }

  .about-steps {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .about-step {
    min-height: 180px;
  }

  .about-step-connector {
    display: none;
  }

  .about-cta {
    min-height: 0;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 70px;
    margin-bottom: 50px;
    padding: 35px 27px;
  }

  .about-cta-art {
    width: 100%;
    height: 180px;
  }

  .ring-three {
    width: 220px;
    height: 220px;
  }

  .ring-two {
    width: 165px;
    height: 165px;
  }

  .ring-one {
    width: 110px;
    height: 110px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-page *,
  .about-page *::before,
  .about-page *::after {
    transition-duration: 0.01ms !important;
  }
}
</style>
