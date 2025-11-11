import { findProduct, filterByPrice } from './products.js';
import { addToCart, calculateTotal } from './cart.js';
const electronics = [
    {
        id: 1,
        name: "Смартфон 'Galaxy S25'",
        price: 35000,
        description: "Флагманський смартфон.",
        inStock: true,
        category: 'electronics',
        brand: 'Samsung',
        warrantyPeriod: 24
    },
    {
        id: 2,
        name: "Ноутбук 'ProBook X'",
        price: 52000,
        description: "Потужний ноутбук для професіоналів.",
        inStock: false,
        category: 'electronics',
        brand: 'MegaBrand',
        warrantyPeriod: 36
    },
    {
        id: 3,
        name: "Бездротові навушники 'AirSounds 5'",
        price: 6500,
        description: "Кришталево чистий звук.",
        inStock: true,
        category: 'electronics',
        brand: 'AudioTech',
        warrantyPeriod: 12
    }
];
const clothing = [
    {
        id: 4,
        name: "Футболка 'Urban Style'",
        price: 850,
        description: "Стильна бавовняна футболка.",
        inStock: true,
        category: 'clothing',
        size: 'L',
        material: 'Бавовна'
    },
    {
        id: 5,
        name: "Джинси 'Classic Fit'",
        price: 2100,
        description: "Класичні сині джинси.",
        inStock: true,
        category: 'clothing',
        size: 'M',
        material: 'Денім'
    }
];
const books = [
    {
        id: 6,
        name: "Майстер та Маргарита",
        price: 450,
        description: "Класика світової літератури.",
        inStock: true,
        category: 'books',
        author: 'М. Булгаков',
        pages: 480
    },
    {
        id: 7,
        name: "Автостопом по Галактиці",
        price: 390,
        description: "Науково-фантастичний роман.",
        inStock: true,
        category: 'books',
        author: 'Дуглас Адамс',
        pages: 224
    }
];
const allProducts = [...electronics, ...clothing, ...books];
console.log("--- Демонстрація роботи ---");
console.log("\n## 1. Пошук товарів ##");
console.log("---------------------------------");
const foundLaptop = findProduct(electronics, 2);
console.log(`Знайдено ноутбук: ${foundLaptop?.name} (В наявності: ${foundLaptop?.inStock})`);
const foundBook = findProduct(books, 7);
console.log(`Знайдено книгу: ${foundBook?.name} (Автор: ${foundBook?.author})`);
const notFoundItem = findProduct(allProducts, 99);
console.log(`Пошук товару з ID 99: ${notFoundItem}`); // undefined
console.log("\n## 2. Фільтрація за ціною ##");
console.log("---------------------------------");
console.log("Товари з ціною до 1000 грн:");
const budgetItems = filterByPrice(allProducts, 1000);
budgetItems.forEach(item => console.log(`- ${item.name} (${item.price} грн)`));
console.log("\nТовари з ціною до 400 грн (має бути 1):");
const veryCheapItems = filterByPrice(allProducts, 400);
veryCheapItems.forEach(item => console.log(`- ${item.name} (${item.price} грн)`));
console.log("\nСпроба фільтрації з від'ємною ціною:");
const negativePriceItems = filterByPrice(allProducts, -100);
console.log(`Знайдено товарів: ${negativePriceItems.length}`);
console.log("\n## 3. Робота з кошиком ##");
console.log("---------------------------------");
let myCart = [];
console.log("Створено порожній кошик.");
// Додаємо товари в кошик
console.log("\n...Додаємо товари...");
const itemTShirt = findProduct(clothing, 4);
const itemHeadphones = findProduct(electronics, 3);
const itemHitchhiker = findProduct(books, 7);
if (itemTShirt) {
    myCart = addToCart(myCart, itemTShirt, 2);
    console.log(`Додано: 2 x ${itemTShirt.name}`);
}
if (itemHeadphones) {
    myCart = addToCart(myCart, itemHeadphones, 1);
    console.log(`Додано: 1 x ${itemHeadphones.name}`);
}
if (itemHitchhiker) {
    myCart = addToCart(myCart, itemHitchhiker, 3);
    console.log(`Додано: 3 x ${itemHitchhiker.name}`);
}
// Демонстрація оновлення кількості
console.log("\n...Додаємо ще одну футболку...");
if (itemTShirt) {
    myCart = addToCart(myCart, itemTShirt, 1);
    console.log(`Додано: 1 x ${itemTShirt.name}`);
}
console.log("\n...Спроба додати 0 товарів...");
if (itemHeadphones) {
    myCart = addToCart(myCart, itemHeadphones, 0);
}
console.log("\n🛒 Вміст кошика:");
myCart.forEach(item => {
    console.log(`- ID: ${item.product.id}, Назва: ${item.product.name}, Кількість: ${item.quantity}`);
});
console.log("\n## 4. Загальна вартість ##");
console.log("---------------------------------");
const total = calculateTotal(myCart);
console.log("Підрахунок:");
console.log(`- Футболки: 3 шт * ${itemTShirt?.price} грн = ${3 * (itemTShirt?.price || 0)} грн`);
console.log(`- Навушники: 1 шт * ${itemHeadphones?.price} грн = ${1 * (itemHeadphones?.price || 0)} грн`);
console.log(`- Книги: 3 шт * ${itemHitchhiker?.price} грн = ${3 * (itemHitchhiker?.price || 0)} грн`);
console.log("---------------------------------");
console.log(`Загальна вартість кошика: ${total} грн`);
//# sourceMappingURL=index.js.map