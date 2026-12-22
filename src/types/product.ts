export type Product = {
    id: string;
    name: string;
    description: string | null;
    price: number | string,
    stock: number;
    category: string;
    isActive: boolean;
    createdAt: Date | string;
    updatedAt: Date | string;
}