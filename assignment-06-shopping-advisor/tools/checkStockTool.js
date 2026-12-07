
import { tool } from "langchain";
import { z } from "zod";
import { checkStock } from "../data/productFunctions.js";

export const checkStockTool = tool(
    async ({ productName }) => {
        console.log(`[Tool Execution] check_stock: ${productName}`);

        return checkStock(productName);
    },
    {
        name: "check_stock",
        description: "Checks the current fictional internal store inventory for a named product. Use this before telling the user whether a product is available to purchase.",
        schema: z.object({
            productName: z.string().min(1).describe(
                "The product name to check, such as Dell Inspiron."
            )
        })
    }
);
