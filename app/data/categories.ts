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
    // Pindahkan seluruh data categories milikmu ke sini.
];

export const getCategoryBySlug = (slug: string) => {
    return categories.find((category) => category.slug === slug);
};