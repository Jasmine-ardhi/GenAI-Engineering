
import { careerAgent } from "./config/agent.js";

async function testAgent() {
    try {
        const result = await careerAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: `
Research current Backend Developer requirements in India
for freshers.

My current skills are JavaScript, Node.js, Express and MongoDB.

Identify skill gaps and suggest a learning roadmap.
Include source URLs from your search results.
`
                }
            ]
        });

        console.log("\nAgent execution trace:");

        for (const message of result.messages) {
            console.log("\nMessage type:", message.type);
            console.log("Message content:", message.content);

            if (message.tool_calls?.length) {
                console.log("Tool calls:", message.tool_calls);
            }
        }

        const finalMessage = result.messages[result.messages.length - 1];

        console.log("\nFinal AI Response:");
        console.log(finalMessage.content);

    } catch (error) {
        console.error("Agent test failed:", error.message);
    }
}

testAgent();
