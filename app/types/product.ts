
export interface Product {
    id: number;
    slug: string;
    name: string;
    tagline: string;
    description: string;
    category: string;
    type: "Free" | "Premium";
    price: number;
    technologies: string[];
    features: string[];
    thumbnail?: string;
    previewImages: string[];
    livePreviewUrl: string;
    version: string;
    lastUpdated: string;
    isFeatured: boolean;
}
