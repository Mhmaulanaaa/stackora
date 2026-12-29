
import type { Product } from "~/types/product";

type ProductSeed = Pick<
    Product,
    | "id"
    | "slug"
    | "name"
    | "tagline"
    | "description"
    | "category"
    | "type"
    | "price"
    | "technologies"
    | "features"
    | "thumbnail"
> &
    Partial<
        Pick<
            Product,
            | "previewImages"
            | "livePreviewUrl"
            | "version"
            | "lastUpdated"
            | "isFeatured"
        >
    >;

const createProduct = (data: ProductSeed): Product => ({
    ...data,
    previewImages: data.previewImages ?? [data.thumbnail ?? ""],
    livePreviewUrl: data.livePreviewUrl ?? "https://example.com",
    version: data.version ?? "1.0.0",
    lastUpdated: data.lastUpdated ?? "December 2026",
    isFeatured: data.isFeatured ?? false,
});

export const products: Product[] = [
    // ==========================================
    // DASHBOARD TEMPLATES
    // ==========================================
    createProduct({
        id: 1,
        slug: "modern-admin-dashboard",
        name: "Modern Admin Dashboard",
        tagline: "A modern dashboard for your next project.",
        description:
            "A clean and responsive admin dashboard template designed to help developers build modern applications faster. Includes reusable interface patterns, analytics layouts, and a consistent design system.",
        category: "Admin Dashboards",
        type: "Free",
        price: 0,
        technologies: ["Nuxt", "Vue.js", "Tailwind CSS", "TypeScript"],
        features: [
            "Fully responsive dashboard layout",
            "Modern analytics overview",
            "Reusable UI components",
            "Light and dark mode support",
            "Clean and maintainable code structure",
            "Easy customization",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85",
        previewImages: [
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85",
            "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1400&q=85",
        ],
        isFeatured: true,
    }),
    createProduct({
        id: 5,
        slug: "analytics-dashboard-pro",
        name: "Analytics Dashboard Pro",
        tagline: "Turn complex data into clear insights.",
        description:
            "A professional analytics dashboard with data visualization, reporting layouts, and reusable chart components for modern business applications.",
        category: "Admin Dashboards",
        type: "Premium",
        price: 39,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Interactive analytics overview",
            "Chart and data visualization layouts",
            "Revenue and performance reports",
            "Responsive dashboard design",
            "Reusable components",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1400&q=85",
        isFeatured: true,
    }),
    createProduct({
        id: 6,
        slug: "minimal-crm-dashboard",
        name: "Minimal CRM Dashboard",
        tagline: "Manage customers with a cleaner workflow.",
        description:
            "A minimal CRM interface for managing customers, tracking leads, and organizing sales activities in one place.",
        category: "Admin Dashboards",
        type: "Free",
        price: 0,
        technologies: ["Vue.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Customer management interface",
            "Lead tracking overview",
            "Sales activity timeline",
            "Clean data tables",
            "Responsive layout",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85",
    }),
    createProduct({
        id: 7,
        slug: "project-management-dashboard",
        name: "Project Management Dashboard",
        tagline: "Keep every project organized and on track.",
        description:
            "A modern project management dashboard with task boards, project summaries, team activity, and progress tracking.",
        category: "Admin Dashboards",
        type: "Premium",
        price: 35,
        technologies: ["Nuxt", "Vue.js", "Tailwind CSS"],
        features: [
            "Project overview cards",
            "Task management layouts",
            "Team activity sections",
            "Project progress indicators",
            "Responsive interface",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=85",
    }),
    createProduct({
        id: 8,
        slug: "finance-admin-dashboard",
        name: "Finance Admin Dashboard",
        tagline: "A smarter interface for financial monitoring.",
        description:
            "A financial dashboard template for monitoring transactions, revenue, expenses, and business performance.",
        category: "Admin Dashboards",
        type: "Premium",
        price: 45,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Financial summary cards",
            "Transaction history",
            "Revenue visualization",
            "Expense tracking",
            "Modern responsive layout",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1400&q=85",
    }),

    // ==========================================
    // WEBSITE TEMPLATES
    // ==========================================
    createProduct({
        id: 2,
        slug: "ecommerce-starter-kit",
        name: "Ecommerce Starter Kit",
        tagline: "Everything you need to start an online store.",
        description:
            "A modern ecommerce starter template with clean layouts and reusable sections for product listings, product details, and online shopping experiences.",
        category: "Website Templates",
        type: "Premium",
        price: 29,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Modern ecommerce homepage",
            "Product listing layout",
            "Product detail page",
            "Responsive shopping experience",
            "Reusable UI components",
            "Easy customization",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1400&q=85",
        previewImages: [
            "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1400&q=85",
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=85",
        ],
        isFeatured: true,
    }),
    createProduct({
        id: 3,
        slug: "portfolio-website",
        name: "Portfolio Website",
        tagline: "Showcase your work with a minimal portfolio.",
        description:
            "A minimal portfolio template for designers, developers, and creative professionals who want to present their work with clarity and style.",
        category: "Website Templates",
        type: "Free",
        price: 0,
        technologies: ["HTML", "SCSS", "JavaScript"],
        features: [
            "Minimal portfolio layout",
            "Project showcase",
            "Responsive design",
            "About and contact sections",
            "Simple customization",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=85",
        previewImages: [
            "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=85",
            "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1400&q=85",
        ],
    }),
    createProduct({
        id: 9,
        slug: "creative-agency-website",
        name: "Creative Agency Website",
        tagline: "Make your agency stand out online.",
        description:
            "A bold agency website template with creative layouts, service sections, project showcases, and contact pages.",
        category: "Website Templates",
        type: "Premium",
        price: 32,
        technologies: ["Nuxt", "Vue.js", "Tailwind CSS"],
        features: [
            "Creative hero section",
            "Services overview",
            "Portfolio showcase",
            "Team introduction",
            "Contact page",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&q=85",
        isFeatured: true,
    }),
    createProduct({
        id: 10,
        slug: "personal-brand-website",
        name: "Personal Brand Website",
        tagline: "Build a memorable personal online presence.",
        description:
            "A clean personal branding website for consultants, creators, freelancers, and professionals.",
        category: "Website Templates",
        type: "Free",
        price: 0,
        technologies: ["HTML", "SCSS", "JavaScript"],
        features: [
            "Personal introduction",
            "Professional experience section",
            "Portfolio showcase",
            "Social media links",
            "Responsive design",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=1400&q=85",
    }),
    createProduct({
        id: 11,
        slug: "architecture-studio",
        name: "Architecture Studio",
        tagline: "Present architectural projects beautifully.",
        description:
            "An elegant website template for architecture studios and interior design professionals, featuring large imagery and editorial layouts.",
        category: "Website Templates",
        type: "Premium",
        price: 42,
        technologies: ["Next.js", "TypeScript", "SCSS"],
        features: [
            "Editorial homepage layout",
            "Project gallery",
            "Studio profile",
            "Image-focused presentation",
            "Responsive navigation",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85",
    }),
    createProduct({
        id: 12,
        slug: "restaurant-website",
        name: "Restaurant Website",
        tagline: "A delicious digital experience for restaurants.",
        description:
            "A stylish restaurant website with menu sections, restaurant information, gallery, and reservation call-to-actions.",
        category: "Website Templates",
        type: "Free",
        price: 0,
        technologies: ["Vue.js", "Tailwind CSS", "JavaScript"],
        features: [
            "Restaurant hero section",
            "Digital menu layout",
            "Food gallery",
            "Location and contact information",
            "Reservation CTA",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=85",
    }),

    // ==========================================
    // LANDING PAGES
    // ==========================================
    createProduct({
        id: 4,
        slug: "saas-landing-page",
        name: "SaaS Landing Page",
        tagline: "A beautiful landing page for modern startups.",
        description:
            "A polished landing page template for SaaS products, startups, and digital businesses. Its flexible sections make it easy to adapt to different products and brands.",
        category: "Landing Pages",
        type: "Premium",
        price: 29,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Conversion-focused landing page",
            "Responsive layouts",
            "Reusable sections",
            "Modern typography",
            "SEO-friendly structure",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1400&q=85",
        previewImages: [
            "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1400&q=85",
            "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=85",
        ],
        isFeatured: true,
    }),
    createProduct({
        id: 13,
        slug: "startup-launch-landing",
        name: "Startup Launch Landing",
        tagline: "Launch your next big idea with confidence.",
        description:
            "A modern startup landing page designed to introduce products, communicate value propositions, and generate early interest.",
        category: "Landing Pages",
        type: "Free",
        price: 0,
        technologies: ["Nuxt", "Vue.js", "Tailwind CSS"],
        features: [
            "Startup hero section",
            "Product highlights",
            "Feature comparison",
            "Testimonials",
            "Newsletter CTA",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85",
    }),
    createProduct({
        id: 14,
        slug: "mobile-app-landing",
        name: "Mobile App Landing",
        tagline: "Showcase your mobile app with style.",
        description:
            "A conversion-focused landing page for mobile applications with feature highlights, app previews, and download sections.",
        category: "Landing Pages",
        type: "Premium",
        price: 25,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "App introduction hero",
            "Device mockup section",
            "Feature highlights",
            "User testimonials",
            "App download CTA",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1400&q=85",
    }),
    createProduct({
        id: 15,
        slug: "coming-soon-landing",
        name: "Coming Soon Landing",
        tagline: "Build anticipation before your next launch.",
        description:
            "A simple and elegant coming soon page with countdown space, email subscription, and product introduction.",
        category: "Landing Pages",
        type: "Free",
        price: 0,
        technologies: ["HTML", "SCSS", "JavaScript"],
        features: [
            "Minimal hero section",
            "Countdown display layout",
            "Email subscription form",
            "Responsive design",
            "Lightweight structure",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&q=85",
    }),
    createProduct({
        id: 16,
        slug: "digital-product-landing",
        name: "Digital Product Landing",
        tagline: "Present and promote your digital products.",
        description:
            "A polished landing page for digital products, online tools, downloadable resources, and creator businesses.",
        category: "Landing Pages",
        type: "Premium",
        price: 35,
        technologies: ["Nuxt", "TypeScript", "Tailwind CSS"],
        features: [
            "Product showcase",
            "Benefits and features section",
            "Pricing layout",
            "Customer testimonials",
            "Conversion-focused CTA",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1400&q=85",
    }),

    // ==========================================
    // STARTER KITS
    // ==========================================
    createProduct({
        id: 17,
        slug: "nuxt-saas-starter",
        name: "Nuxt SaaS Starter",
        tagline: "Start building your SaaS application faster.",
        description:
            "A structured Nuxt starter template for SaaS applications with reusable layouts, dashboard foundations, and organized project architecture.",
        category: "Starter Kits",
        type: "Premium",
        price: 49,
        technologies: ["Nuxt", "Vue.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Organized Nuxt architecture",
            "Reusable application layouts",
            "Dashboard foundation",
            "TypeScript support",
            "Light and dark mode",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1400&q=85",
        isFeatured: true,
    }),
    createProduct({
        id: 18,
        slug: "nextjs-starter-template",
        name: "Next.js Starter Template",
        tagline: "A clean foundation for your next web app.",
        description:
            "A developer-friendly Next.js starter with reusable components, structured pages, and a modern styling setup.",
        category: "Starter Kits",
        type: "Free",
        price: 0,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Structured project setup",
            "Reusable components",
            "Responsive layouts",
            "TypeScript configuration",
            "Clean code structure",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=85",
    }),
    createProduct({
        id: 19,
        slug: "vue-dashboard-starter",
        name: "Vue Dashboard Starter",
        tagline: "A flexible starting point for Vue applications.",
        description:
            "A Vue-based starter kit with reusable dashboard components, navigation layouts, and a scalable folder structure.",
        category: "Starter Kits",
        type: "Free",
        price: 0,
        technologies: ["Vue.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Vue component structure",
            "Dashboard layout",
            "Reusable navigation",
            "Responsive design",
            "Easy customization",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&q=85",
    }),
    createProduct({
        id: 20,
        slug: "nestjs-api-starter",
        name: "NestJS API Starter",
        tagline: "Build scalable backend APIs with confidence.",
        description:
            "A backend starter template for building modular APIs with NestJS, TypeScript, and a clean architecture approach.",
        category: "Starter Kits",
        type: "Premium",
        price: 39,
        technologies: ["NestJS", "TypeScript"],
        features: [
            "Modular application structure",
            "Organized API modules",
            "TypeScript support",
            "Scalable architecture",
            "Clean code conventions",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=85",
    }),

    // ==========================================
    // UI KITS
    // ==========================================
    createProduct({
        id: 21,
        slug: "minimal-ui-kit",
        name: "Minimal UI Kit",
        tagline: "A versatile UI foundation for modern products.",
        description:
            "A collection of minimal interface patterns and reusable design components for building consistent web experiences.",
        category: "UI Kits",
        type: "Free",
        price: 0,
        technologies: ["Vue.js", "Tailwind CSS"],
        features: [
            "Reusable interface patterns",
            "Buttons and form elements",
            "Card and navigation components",
            "Consistent spacing system",
            "Responsive design",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400&q=85",
        isFeatured: true,
    }),
    createProduct({
        id: 22,
        slug: "saas-component-library",
        name: "SaaS Component Library",
        tagline: "Reusable components for SaaS interfaces.",
        description:
            "A modern component collection for SaaS applications, including pricing cards, feature sections, dashboards, and navigation patterns.",
        category: "UI Kits",
        type: "Premium",
        price: 35,
        technologies: ["Nuxt", "Vue.js", "TypeScript", "Tailwind CSS"],
        features: [
            "SaaS interface components",
            "Pricing and feature sections",
            "Dashboard UI patterns",
            "Consistent design tokens",
            "Dark mode support",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1400&q=85",
    }),
    createProduct({
        id: 23,
        slug: "ecommerce-ui-kit",
        name: "Ecommerce UI Kit",
        tagline: "Build consistent shopping experiences.",
        description:
            "A collection of ecommerce interface components for product discovery, shopping layouts, and online store experiences.",
        category: "UI Kits",
        type: "Premium",
        price: 29,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Product cards",
            "Product detail layouts",
            "Shopping category components",
            "Navigation patterns",
            "Responsive components",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=85",
    }),
    createProduct({
        id: 24,
        slug: "developer-portfolio-ui-kit",
        name: "Developer Portfolio UI Kit",
        tagline: "Create a professional developer portfolio.",
        description:
            "A collection of portfolio-focused UI components for developers, designers, and independent creators.",
        category: "UI Kits",
        type: "Free",
        price: 0,
        technologies: ["HTML", "SCSS", "JavaScript"],
        features: [
            "Portfolio hero sections",
            "Project showcase cards",
            "Experience timeline",
            "Contact components",
            "Responsive layouts",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=85",
    }),


    // ==========================================
    // E-COMMERCE
    // ==========================================
    createProduct({
        id: 25,
        slug: "modern-fashion-store",
        name: "Modern Fashion Store",
        tagline: "A stylish storefront for modern fashion brands.",
        description:
            "A premium fashion ecommerce template featuring elegant product displays, collection pages, product details, and a seamless shopping experience for modern clothing brands.",
        category: "E-commerce",
        type: "Premium",
        price: 39,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Modern fashion storefront",
            "Product listing and filtering",
            "Product detail pages",
            "Shopping cart interface",
            "Responsive mobile layouts",
            "Editorial collection sections",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=85",
        previewImages: [
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=85",
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=85",
        ],
        isFeatured: true,
    }),

    createProduct({
        id: 26,
        slug: "minimal-product-store",
        name: "Minimal Product Store",
        tagline: "A clean shopping experience for digital and physical products.",
        description:
            "A minimal ecommerce website template designed for brands that value simplicity, featuring product collections, detailed product pages, and clean shopping layouts.",
        category: "E-commerce",
        type: "Free",
        price: 0,
        technologies: ["Vue.js", "Nuxt", "Tailwind CSS"],
        features: [
            "Minimal ecommerce homepage",
            "Product collection grid",
            "Product detail layout",
            "Shopping cart interface",
            "Responsive navigation",
            "Reusable product cards",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=85",
    }),

    createProduct({
        id: 27,
        slug: "organic-market-store",
        name: "Organic Market Store",
        tagline: "Bring your organic products online beautifully.",
        description:
            "A fresh and modern online grocery store template for organic food brands, local markets, and healthy lifestyle businesses.",
        category: "E-commerce",
        type: "Premium",
        price: 45,
        technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Organic product showcase",
            "Category-based product browsing",
            "Product detail pages",
            "Shopping cart and checkout layouts",
            "Promotional banner sections",
            "Mobile-friendly interface",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&q=85",
    }),

    // ==========================================
    // SAAS TEMPLATES
    // ==========================================
    createProduct({
        id: 28,
        slug: "orbit-saas-platform",
        name: "Orbit SaaS Platform",
        tagline: "A complete interface for your next SaaS product.",
        description:
            "A modern SaaS application template with a polished marketing website, application dashboard, pricing pages, and account management layouts.",
        category: "SaaS Templates",
        type: "Premium",
        price: 59,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
        features: [
            "SaaS marketing homepage",
            "Application dashboard",
            "Pricing and subscription pages",
            "Authentication layouts",
            "User profile management",
            "Light and dark mode",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=85",
        isFeatured: true,
    }),

    createProduct({
        id: 29,
        slug: "flowtask-saas",
        name: "FlowTask SaaS",
        tagline: "Manage projects and teams in one workspace.",
        description:
            "A project management SaaS template designed for productivity platforms, featuring task boards, team workspaces, project analytics, and collaboration interfaces.",
        category: "SaaS Templates",
        type: "Free",
        price: 0,
        technologies: ["Nuxt", "Vue.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Project overview dashboard",
            "Task management board",
            "Team workspace layout",
            "Project activity timeline",
            "Task status indicators",
            "Responsive dashboard",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=85",
    }),

    createProduct({
        id: 30,
        slug: "cloudsync-saas-dashboard",
        name: "CloudSync SaaS Dashboard",
        tagline: "Monitor your cloud infrastructure with clarity.",
        description:
            "A professional SaaS dashboard interface for cloud-based applications, with infrastructure monitoring, usage analytics, service status, and account management.",
        category: "SaaS Templates",
        type: "Premium",
        price: 49,
        technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Cloud monitoring dashboard",
            "Infrastructure overview",
            "Usage analytics and charts",
            "Service status monitoring",
            "Account management interface",
            "Responsive application layout",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=85",
    }),

    // ==========================================
    // DEVELOPER TOOLS
    // ==========================================
    createProduct({
        id: 31,
        slug: "devkit-developer-dashboard",
        name: "DevKit Developer Dashboard",
        tagline: "A powerful workspace for developer productivity.",
        description:
            "A developer-focused dashboard template for managing projects, API integrations, deployment activity, and development resources in one place.",
        category: "Developer Tools",
        type: "Premium",
        price: 45,
        technologies: ["Nuxt", "Vue.js", "TypeScript", "Tailwind CSS"],
        features: [
            "Developer overview dashboard",
            "Project management interface",
            "API usage monitoring",
            "Deployment activity timeline",
            "Code repository overview",
            "Reusable dashboard components",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=85",
        isFeatured: true,
    }),

    createProduct({
        id: 32,
        slug: "rest-api-documentation",
        name: "REST API Documentation",
        tagline: "Document and present your APIs professionally.",
        description:
            "A clean API documentation website template for developers and engineering teams, featuring endpoint references, request examples, navigation, and code snippets.",
        category: "Developer Tools",
        type: "Free",
        price: 0,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        features: [
            "API documentation layout",
            "Endpoint navigation sidebar",
            "Code snippet sections",
            "Request and response examples",
            "Search interface",
            "Responsive documentation pages",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&q=85",
    }),

    createProduct({
        id: 33,
        slug: "nestjs-boilerplate-pro",
        name: "NestJS Boilerplate Pro",
        tagline: "A scalable backend foundation for modern applications.",
        description:
            "A structured backend starter project for building scalable REST APIs with NestJS, TypeScript, database integration, and modular application architecture.",
        category: "Developer Tools",
        type: "Premium",
        price: 55,
        technologies: ["NestJS", "TypeScript", "PostgreSQL", "Prisma"],
        features: [
            "Modular NestJS architecture",
            "REST API structure",
            "Database integration",
            "Prisma ORM setup",
            "Authentication foundation",
            "Environment configuration",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=85",
    }),

    // ==========================================
    // MOBILE UI
    // ==========================================
    createProduct({
        id: 34,
        slug: "fintrack-mobile-app",
        name: "FinTrack Mobile App",
        tagline: "A modern mobile banking and finance interface.",
        description:
            "A polished mobile finance application UI template for tracking expenses, managing budgets, monitoring transactions, and visualizing personal financial activity.",
        category: "Mobile UI",
        type: "Premium",
        price: 35,
        technologies: ["Flutter", "Dart", "Figma"],
        features: [
            "Mobile finance dashboard",
            "Transaction history",
            "Expense tracking interface",
            "Budget management screens",
            "Financial analytics",
            "Modern mobile navigation",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1400&q=85",
        isFeatured: true,
    }),

    createProduct({
        id: 35,
        slug: "travel-app-ui",
        name: "Travel App UI",
        tagline: "Design beautiful travel experiences for mobile.",
        description:
            "A modern travel booking mobile UI kit featuring destination discovery, hotel listings, booking flows, and travel itinerary screens.",
        category: "Mobile UI",
        type: "Free",
        price: 0,
        technologies: ["React Native", "Expo", "Figma"],
        features: [
            "Travel discovery screen",
            "Destination detail pages",
            "Hotel and accommodation listings",
            "Booking flow interface",
            "Travel itinerary screens",
            "Responsive mobile layouts",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1400&q=85",
    }),

    createProduct({
        id: 36,
        slug: "food-delivery-mobile-ui",
        name: "Food Delivery Mobile UI",
        tagline: "A delicious mobile experience for food ordering.",
        description:
            "A complete food delivery mobile interface for restaurants and food ordering applications, featuring restaurant discovery, food menus, cart, and order tracking.",
        category: "Mobile UI",
        type: "Premium",
        price: 39,
        technologies: ["Flutter", "Dart", "Figma"],
        features: [
            "Restaurant discovery screen",
            "Food category browsing",
            "Restaurant and menu details",
            "Shopping cart interface",
            "Order tracking screen",
            "User profile and order history",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400&q=85",
    }),

    // ==========================================
    // COMPONENTS
    // ==========================================
    createProduct({
        id: 37,
        slug: "shadcn-dashboard-components",
        name: "Shadcn Dashboard Components",
        tagline: "Beautiful reusable components for dashboard interfaces.",
        description:
            "A collection of modern dashboard components designed to accelerate development, including cards, tables, charts, navigation elements, and form layouts.",
        category: "Components",
        type: "Premium",
        price: 29,
        technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
        features: [
            "Dashboard statistic cards",
            "Reusable data tables",
            "Chart and analytics components",
            "Sidebar navigation",
            "Form and input components",
            "Dark mode support",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400&q=85",
        isFeatured: true,
    }),

    createProduct({
        id: 38,
        slug: "vue-ui-component-library",
        name: "Vue UI Component Library",
        tagline: "Build Vue applications with reusable UI elements.",
        description:
            "A flexible Vue component collection featuring reusable buttons, form controls, navigation elements, cards, dialogs, and interactive interface patterns.",
        category: "Components",
        type: "Free",
        price: 0,
        technologies: ["Vue.js", "Nuxt", "TypeScript", "Tailwind CSS"],
        features: [
            "Reusable button components",
            "Form and input elements",
            "Navigation components",
            "Cards and content layouts",
            "Modal and dialog patterns",
            "Consistent design system",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1400&q=85",
    }),

    createProduct({
        id: 39,
        slug: "motion-animation-library",
        name: "Motion Animation Library",
        tagline: "Add delightful interactions to modern websites.",
        description:
            "A curated collection of reusable animation patterns and interactive components for creating engaging web experiences with smooth transitions and micro-interactions.",
        category: "Components",
        type: "Premium",
        price: 25,
        technologies: ["React", "Vue.js", "TypeScript", "GSAP", "Tailwind CSS"],
        features: [
            "Animated hero sections",
            "Scroll-based animations",
            "Interactive hover effects",
            "Page transition patterns",
            "Reusable motion components",
            "Smooth micro-interactions",
        ],
        thumbnail:
            "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1400&q=85",
    }),

];

// ==========================================
// PRODUCT HELPERS
// ==========================================

export const getProductBySlug = (slug: string) =>
    products.find((product) => product.slug === slug);

export const getRelatedProducts = (currentProduct: Product) =>
    products
        .filter(
            (product) =>
                product.id !== currentProduct.id &&
                product.category === currentProduct.category,
        )
        .slice(0, 3);
