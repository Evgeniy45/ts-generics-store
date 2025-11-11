export const findProduct = (products, id) => {
    return products.find(product => product.id === id);
};
export const filterByPrice = (products, maxPrice) => {
    if (maxPrice < 0) {
        console.error("Максимальна ціна не може бути від'ємною.");
        return [];
    }
    return products.filter(product => product.price <= maxPrice);
};
//# sourceMappingURL=products.js.map