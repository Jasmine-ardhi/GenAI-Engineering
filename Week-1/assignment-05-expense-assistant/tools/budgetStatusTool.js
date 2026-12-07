
import { tool } from "langchain";
import { z } from "zod";
import { getBudgetStatus } from "../data/expenseFunctions.js";

export const budgetStatusTool = tool(
    async ({ proposedAmount }) => {
        console.log("[Tool Execution] get_budget_status");

        const status = getBudgetStatus();

        const result = {
            ...status,
            currency: "INR"
        };

        if (proposedAmount !== undefined) {
            const difference = proposedAmount - status.remaining;

            result.proposedAmount = proposedAmount;
            result.canAfford = difference <= 0;
            result.excessAmount = Math.max(0, difference);
            result.remainingAfterPurchase = Math.max(
                0,
                status.remaining - proposedAmount
            );
        }

        return result;
    },
    {
        name: "get_budget_status",
        description: "Returns the monthly budget, total expenditure and remaining balance. When the user asks whether they can afford a proposed expense, provide the proposedAmount so the tool can calculate affordability and any excess.",
        schema: z.object({
            proposedAmount: z.number().positive().optional().describe(
                "Optional proposed expense amount in INR."
            )
        })
    }
);
