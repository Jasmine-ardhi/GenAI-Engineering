
import { products } from "./products.js";

// Normalize product names for reliable matching
function normalizeName(name) {
    return name.trim().toLowerCase().replace(/\s+/g, " ");
}

// Find one product by name
export function searchProduct(productName) {
    const normalizedName = normalizeName(productName);

    const product = products.find(
        item => normalizeName(item.name) === normalizedName
    );

    if (!product) {
        return {
            found: false,
            message: `No product found with the name ${productName}.`
        };
    }

    return {
        found: true,
        product
    };
}

// Filter products by category, budget and RAM
export function filterProducts(category, maxPrice, minRamGB) {
    const normalizedCategory = category.trim().toLowerCase();

    return products.filter(product => {
        const matchesCategory =
            product.category.toLowerCase() === normalizedCategory;

        // Maximum price is inclusive
        const matchesPrice =
            maxPrice === undefined || product.price <= maxPrice;

        // Products without RAM information do not match a RAM requirement
        const ramCapacity = product.ram
            ? Number.parseInt(product.ram, 10)
            : null;

        const matchesRam =
            minRamGB === undefined ||
            (ramCapacity !== null && ramCapacity >= minRamGB);

        return matchesCategory && matchesPrice && matchesRam;
    });
}

// Check product availability
export function checkStock(productName) {
    const result = searchProduct(productName);

    if (!result.found) {
        return result;
    }

    const product = result.product;

    return {
        found: true,
        productName: product.name,
        stock: product.stock,
        available: product.stock > 0,
        message: product.stock > 0
            ? `${product.name} is in stock.`
            : `${product.name} is currently out of stock.`
    };
}
