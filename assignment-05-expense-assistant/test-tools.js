
import { totalExpensesTool } from "./tools/totalExpensesTool.js";
import { categoryExpensesTool } from "./tools/categoryExpensesTool.js";
import { expenseBreakdownTool } from "./tools/expenseBreakdownTool.js";
import { budgetStatusTool } from "./tools/budgetStatusTool.js";

async function testTools() {
    console.log("\n1. Total Expenses:");
    console.log(await totalExpensesTool.invoke({}));

    console.log("\n2. Food Expenses:");
    console.log(await categoryExpensesTool.invoke({ category: "food" }));

    console.log("\n3. Unknown Category:");
    console.log(await categoryExpensesTool.invoke({ category: "rent" }));

    console.log("\n4. Expense Breakdown:");
    console.log(await expenseBreakdownTool.invoke({}));

    console.log("\n5. Budget Status:");
    console.log(await budgetStatusTool.invoke({}));
}

testTools().catch(error => {
    console.error("Tool test failed:", error.message);
});
