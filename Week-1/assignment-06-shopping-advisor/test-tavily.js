
import { searchTool } from "./config/tavily.js";

async function testTavily() {
    try {
        const result = await searchTool.invoke({
            query: "ASUS Vivobook 16GB RAM laptop price India"
        });

        console.log("\nTavily Search Results:");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Tavily test failed:", error.message);
    }
}

testTavily();
