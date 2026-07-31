export interface Sale {
    id: number;
    userId: number;
    total: number;
    status: string | null;
    createdAt: string;
    items: SaleItem[] | null;
}

export interface SaleItem {
    productId: number;
    quantity: number;
    price: number;
}