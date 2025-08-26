export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
}

export interface MenuCategory {
    id: number;
    name: string;
    items: MenuItem[];
}

export interface GalleryImage {
    id: number;
    src: string;
    alt: string;
}

export interface RestaurantStory {
    title: string;
    content: string;
    chefName: string;
    chefBio: string;
}