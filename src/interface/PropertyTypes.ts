interface Feature {
    name: string;
    quantity?: number;
    isAvailable?: boolean;
}

interface PropertyImage {
    imgUrl: string;
    isFeatured?: Boolean;
}

export default interface Property {
    id: string;
    name: string;
    address: string;
    rent: string;
    images: PropertyImage[];
    features: Feature[];
}
