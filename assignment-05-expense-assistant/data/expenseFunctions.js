
import { expenses, monthlyBudget } from "./expenses.js";

// Calculate total expenditure
export function getTotalExpenses() {
    return expenses.reduce((total, expense) => {
        return total + expense.amount;
    }, 0);
}

// Calculate expenditure for one category
export function getCategoryExpenses(category) {
    const normalizedCategory = category.trim().toLowerCase();

    const matchingExpenses = expenses.filter(
        expense => expense.category.toLowerCase() === normalizedCategory
    );

    if (matchingExpenses.length === 0) {
        return {
            found: false,
            category: normalizedCategory,
            message: `No recorded expenses found for ${normalizedCategory}.`
        };
    }

    const total = matchingExpenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    return {
        found: true,
        category: normalizedCategory,
        total
    };
}

// Group expenditure by category
export function getExpenseBreakdown() {
    return expenses.reduce((breakdown, expense) => {
        breakdown[expense.category] =
            (breakdown[expense.category] || 0) + expense.amount;

        return breakdown;
    }, {});
}

// Calculate budget status
export function getBudgetStatus() {
    const total = getTotalExpenses();

    return {
        budget: monthlyBudget,
        totalExpenses: total,
        remaining: monthlyBudget - total,
        exceeded: total > monthlyBudget
    };
}
