
export interface Category {
    name: string;
    slug: string;
    description: string;
    icon: string;
    technologies: string[];
    accent: string;
    featured?: boolean;
}

export const categories: Category[] = [
    {
        name: "Website Templates",
        slug: "website-templates",
        description:
            "Beautifully crafted website templates for businesses, portfolios, and creative projects.",
        icon: "i-lucide-panels-top-left",
        technologies: ["HTML", "Vue", "Nuxt"],
        accent: "#10b981",
        featured: true,
    },
    {
        name: "Admin Dashboards",
        slug: "admin-dashboards",
        description:
            "Powerful dashboard interfaces for managing data, users, and business operations.",
        icon: "i-lucide-layout-dashboard",
        technologies: ["Vue", "Nuxt", "Tailwind"],
        accent: "#6366f1",
    },
    {
        name: "UI Kits",
        slug: "ui-kits",
        description:
            "Reusable interface elements and design resources to accelerate your workflow.",
        icon: "i-lucide-component",
        technologies: ["Figma", "Tailwind", "CSS"],
        accent: "#0ea5e9",
    },
    {
        name: "E-commerce",
        slug: "e-commerce",
        description:
            "Ready-to-use storefronts and shopping experiences for online businesses.",
        icon: "i-lucide-shopping-bag",
        technologies: ["Next.js", "Vue", "HTML"],
        accent: "#f59e0b",
    },
    {
        name: "SaaS Templates",
        slug: "saas-templates",
        description:
            "Launch your next SaaS product with polished landing pages and application layouts.",
        icon: "i-lucide-rocket",
        technologies: ["Next.js", "Nuxt", "React"],
        accent: "#8b5cf6",
    },
    {
        name: "Developer Tools",
        slug: "developer-tools",
        description:
            "Useful tools, starter projects, and resources built for developer productivity.",
        icon: "i-lucide-terminal",
        technologies: ["NestJS", "TypeScript", "Node.js"],
        accent: "#14b8a6",
    },
    {
        name: "Mobile UI",
        slug: "mobile-ui",
        description:
            "Modern mobile application interfaces and responsive design resources.",
        icon: "i-lucide-smartphone",
        technologies: ["Flutter", "React Native", "Figma"],
        accent: "#ec4899",
    },
    {
        name: "Components",
        slug: "components",
        description:
            "Flexible components and interface building blocks for your next project.",
        icon: "i-lucide-boxes",
        technologies: ["Vue", "React", "Tailwind"],
        accent: "#64748b",
    },
];

export const getCategoryBySlug = (slug: string) => {
    const normalizedSlug = slug.trim().toLowerCase();

    return categories.find(
        (category) => category.slug.toLowerCase() === normalizedSlug
    );
};
