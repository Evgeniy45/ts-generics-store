import { BaseProduct } from './types.js'; 


export const findProduct = <T extends BaseProduct>(products: T[], id: number): T | undefined => {
  return products.find(product => product.id === id);
};


export const filterByPrice = <T extends BaseProduct>(products: T[], maxPrice: number): T[] => {
  if (maxPrice < 0) {
    console.error("Максимальна ціна не може бути від'ємною.");
    return [];
  }
  return products.filter(product => product.price <= maxPrice);
};