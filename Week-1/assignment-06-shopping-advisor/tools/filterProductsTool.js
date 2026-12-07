
import { tool } from "langchain";
import { z } from "zod";
import { filterProducts } from "../data/productFunctions.js";

export const filterProductsTool = tool(
    async ({ category, maxPrice, minRamGB }) => {
        console.log("[Tool Execution] filter_products:", {
            category,
            maxPrice,
            minRamGB
        });

        return filterProducts(category, maxPrice, minRamGB);
    },
    {
        name: "filter_products",
        description: "Filters the internal store catalogue by product category, optional maximum price and optional minimum RAM in GB. Returns matching products including stock. Use this for budget-based product recommendations.",
        schema: z.object({
            category: z.string().min(1).describe(
                "Product category, such as laptop or accessories."
            ),
            maxPrice: z.number().finite().nonnegative().optional().describe(
                "Optional maximum price in INR, inclusive."
            ),
            minRamGB: z.number().finite().positive().optional().describe(
                "Optional minimum RAM capacity in GB."
            )
        })
    }
);
