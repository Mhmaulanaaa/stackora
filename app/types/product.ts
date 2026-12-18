
export interface Product {
    id: number
    name: string
    slug: string
    description: string
    category: string
    technologies: string[]
    type: 'free' | 'premium'
    price?: number
    thumbnail?: string
}
