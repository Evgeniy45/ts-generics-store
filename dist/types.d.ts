export type BaseProduct = {
    id: number;
    name: string;
    price: number;
    description: string;
    inStock: boolean;
};
export type Electronics = BaseProduct & {
    category: 'electronics';
    brand: string;
    warrantyPeriod: number;
};
export type Clothing = BaseProduct & {
    category: 'clothing';
    size: 'S' | 'M' | 'L' | 'XL';
    material: string;
};
export type Book = BaseProduct & {
    category: 'books';
    author: string;
    pages: number;
};
export type CartItem<T extends BaseProduct> = {
    product: T;
    quantity: number;
};
//# sourceMappingURL=types.d.ts.map