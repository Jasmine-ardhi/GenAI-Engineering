
import { tool } from "langchain";
import { z } from "zod";
import { getCategoryExpenses } from "../data/expenseFunctions.js";

export const categoryExpensesTool = tool(
    async ({ category }) => {
        console.log(`[Tool Execution] get_category_expenses: ${category}`);

        return getCategoryExpenses(category);
    },
    {
        name: "get_category_expenses",
        description: "Calculates expenses for a specific category such as food, travel, shopping, entertainment or utilities. Use this when the user asks how much they spent in a particular category.",
        schema: z.object({
            category: z.string().min(1).describe("Expense category to calculate, such as food or shopping.")
        })
    }
);
