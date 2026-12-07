
import { searchTool } from "./config/tavily.js";

async function testTavily() {
    try {
        const result = await searchTool.invoke({
            query: "Recent Backend Developer job requirements in India for freshers"
        });

        console.log("Tavily search executed successfully!");

        console.log("\nSearch Results:");
        console.dir(result, { depth: null });

    } catch (error) {
        console.error("Tavily search failed:", error.message);
    }
}

testTavily();
