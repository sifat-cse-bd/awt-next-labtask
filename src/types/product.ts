export type Product = {
    id: string;
    name: string;
    description: string | null;
    price: number,
    stock: number;
    category: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}