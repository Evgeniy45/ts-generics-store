export const addToCart = (cart, product, quantity) => {
    if (quantity <= 0) {
        console.error("Кількість має бути позитивним числом.");
        return cart;
    }
    if (!product) {
        console.error("Товар не може бути null або undefined.");
        return cart;
    }
    const existingItem = cart.find(item => item.product.id === product.id);
    if (existingItem) {
        return cart.map(item => item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item);
    }
    else {
        return [...cart, { product, quantity }];
    }
};
export const calculateTotal = (cart) => {
    return cart.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
};
//# sourceMappingURL=cart.js.map