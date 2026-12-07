
import {
    searchProduct,
    filterProducts,
    checkStock
} from "./data/productFunctions.js";

console.log("\n1. Search for MacBook Air:");
console.log(searchProduct("MacBook Air"));

console.log("\n2. Search for unknown product:");
console.log(searchProduct("HP Pavilion"));

console.log("\n3. Laptops under INR 60,000:");
console.log(filterProducts("laptop", 60000));

console.log("\n4. Laptops under INR 60,000 with 16GB RAM:");
console.log(filterProducts("laptop", 60000, 16));

console.log("\n5. Check Dell Inspiron stock:");
console.log(checkStock("Dell Inspiron"));

console.log("\n6. Check Logitech Mouse stock:");
console.log(checkStock("Logitech Mouse"));
