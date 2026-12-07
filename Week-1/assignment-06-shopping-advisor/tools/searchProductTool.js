
import { tool } from "langchain";
import { z } from "zod";
import { searchProduct } from "../data/productFunctions.js";

export const searchProductTool = tool(
    async ({ productName }) => {
        console.log(`[Tool Execution] search_product: ${productName}`);

        return searchProduct(productName);
    },
    {
        name: "search_product",
        description: "Finds a product in the internal store catalogue by its name and returns its price, category, specifications and stock.",
        schema: z.object({
            productName: z.string().min(1).describe(
                "The product name, such as MacBook Air or ASUS Vivobook."
            )
        })
    }
);
