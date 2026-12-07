import { ai, modelName } from "./config/gemini.js";

async function testGemini() {
    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: "Explain what an AI customer support assistant does in two sentences."
        });

        console.log("Gemini connected successfully!");
        console.log("\nGenerated response:");
        console.log(response.text);

    } catch (error) {
        console.error("Gemini connection failed:", error.message);
    }
}

testGemini();