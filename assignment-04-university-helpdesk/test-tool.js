
import { universityInformationTool } from "./tools/universityTool.js";

async function testTool() {
    try {
        console.log("\nTesting valid topic:");

        const result = await universityInformationTool.invoke({
            topic: "attendance"
        });

        console.log("Tool result:", result);

        console.log("\nTesting unknown topic:");

        const unknownResult = await universityInformationTool.invoke({
            topic: "hostel"
        });

        console.log("Tool result:", unknownResult);

        console.log("\nTesting invalid input:");

        await universityInformationTool.invoke({
            topic: 123
        });

    } catch (error) {
        console.log("Validation error:", error.message);
    }
}

testTool();
