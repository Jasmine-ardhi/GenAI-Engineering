
import { searchProductTool } from "./tools/searchProductTool.js";
import { filterProductsTool } from "./tools/filterProductsTool.js";
import { checkStockTool } from "./tools/checkStockTool.js";

async function testTools() {
    console.log("\n1. Search Product:");
    console.log(
        await searchProductTool.invoke({
            productName: "MacBook Air"
        })
    );

    console.log("\n2. Filter Products:");
    console.log(
        await filterProductsTool.invoke({
            category: "laptop",
            maxPrice: 60000,
            minRamGB: 16
        })
    );

    console.log("\n3. Check Stock:");
    console.log(
        await checkStockTool.invoke({
            productName: "Dell Inspiron"
        })
    );

    console.log("\n4. Unknown Product:");
    console.log(
        await searchProductTool.invoke({
            productName: "HP Pavilion"
        })
    );
}

testTools().catch(error => {
    console.error("Tool test failed:", error.message);
});
