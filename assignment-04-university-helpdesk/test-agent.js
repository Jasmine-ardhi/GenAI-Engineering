
import { helpdeskAgent } from "./config/agent.js";

async function testAgent() {
    try {
        const result = await helpdeskAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: "Is 70% attendance enough to appear for examinations?"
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

        console.log("\nFinal Helpdesk Response:");
        console.log(finalMessage.content);

    } catch (error) {
        console.error("Agent test failed:", error.message);
    }
}

testAgent();
