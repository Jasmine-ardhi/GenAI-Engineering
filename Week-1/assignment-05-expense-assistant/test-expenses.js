
import {
    getTotalExpenses,
    getCategoryExpenses,
    getExpenseBreakdown,
    getBudgetStatus
} from "./data/expenseFunctions.js";

console.log("\n1. Total Expenses:");
console.log(getTotalExpenses());

console.log("\n2. Food Expenses:");
console.log(getCategoryExpenses("food"));

console.log("\n3. Unknown Category:");
console.log(getCategoryExpenses("rent"));

console.log("\n4. Expense Breakdown:");
console.log(getExpenseBreakdown());

console.log("\n5. Budget Status:");
console.log(getBudgetStatus());
