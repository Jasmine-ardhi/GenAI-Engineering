import { llm } from "./config/gemini.js";

async function testGemini() {
    try {
        const response = await llm.invoke(
            "Explain JavaScript closures in two simple sentences."
        );

        console.log("LangChain Gemini connected successfully!");

        console.log("\nAI Message:");
        console.log(response);

        console.log("\nGenerated Text:");
        console.log(response.text);

    } catch (error) {
        console.error("Gemini connection failed:", error.message);
    }
}

testGemini();