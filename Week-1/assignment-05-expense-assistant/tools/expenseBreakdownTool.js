
import { tool } from "langchain";
import { z } from "zod";
import { getExpenseBreakdown } from "../data/expenseFunctions.js";

export const expenseBreakdownTool = tool(
    async () => {
        console.log("[Tool Execution] get_expense_breakdown");

        return {
            breakdown: getExpenseBreakdown(),
            currency: "INR"
        };
    },
    {
        name: "get_expense_breakdown",
        description: "Returns the complete spending breakdown grouped by expense category. Use this to identify the highest spending category or suggest ways to reduce expenses.",
        schema: z.object({})
    }
);
