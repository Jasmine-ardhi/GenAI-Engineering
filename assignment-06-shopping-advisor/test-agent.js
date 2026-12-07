
import { shoppingAgent } from "./config/agent.js";

async function testAgent() {
    try {
        const result = await shoppingAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: "I need a laptop under INR 60000 with at least 16GB RAM. Which available product should I buy from your store?"
                }
            ]
        });

        console.log("\nAgent Execution Trace:");

        for (const message of result.messages) {
            console.log("\nMessage Type:", message.type);

            if (message.tool_calls?.length) {
                console.log("Tool Calls:", message.tool_calls);
            }

            if (message.type === "tool") {
                console.log("Tool Result:", message.content);
            }
        }

        const finalMessage = result.messages[result.messages.length - 1];

        console.log("\nFinal Shopping Assistant Response:");
        console.log(finalMessage.content);

    } catch (error) {
        console.error("Agent test failed:", error.message);
    }
}

testAgent();
