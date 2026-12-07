
import { tool } from "langchain";
import { z } from "zod";
import { getTotalExpenses } from "../data/expenseFunctions.js";

export const totalExpensesTool = tool(
    async () => {
        console.log("[Tool Execution] get_total_expenses");

        return {
            totalExpenses: getTotalExpenses(),
            currency: "INR"
        };
    },
    {
        name: "get_total_expenses",
        description: "Calculates the total amount spent across all expense categories.",
        schema: z.object({})
    }
);
