import { BaseProduct } from './types.js';
export declare const findProduct: <T extends BaseProduct>(products: T[], id: number) => T | undefined;
export declare const filterByPrice: <T extends BaseProduct>(products: T[], maxPrice: number) => T[];
//# sourceMappingURL=products.d.ts.map