
import express from "express";
import dotenv from "dotenv";

import { helpdeskAgent } from "./config/agent.js";

dotenv.config();

const app = express();

app.use(express.json());

function extractFinalResponse(messages) {
    const finalMessage = messages[messages.length - 1];

    if (!finalMessage || finalMessage.type !== "ai") {
        return "";
    }

    if (typeof finalMessage.content === "string") {
        return finalMessage.content.trim();
    }

    if (Array.isArray(finalMessage.content)) {
        return finalMessage.content
            .filter(block => block.type === "text")
            .map(block => block.text)
            .join("\n")
            .trim();
    }

    return "";
}

app.post("/helpdesk/chat", async (req, res) => {
    try {
        const { prompt } = req.body ?? {};

        // Validate the request
        if (typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                error: "A non-empty prompt is required."
            });
        }

        console.log("\nStudent Question:", prompt);

        // Invoke the helpdesk agent
        const result = await helpdeskAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: prompt.trim()
                }
            ]
        });

        // Log tool execution in the terminal
        for (const message of result.messages) {
            if (message.tool_calls?.length) {
                console.log("\nTool Calls:", message.tool_calls);
            }

            if (message.type === "tool") {
                console.log("\nTool Result:", message.content);
            }
        }

        // Extract only the final AI response
        const response = extractFinalResponse(result.messages);

        if (!response) {
            return res.status(502).json({
                error: "The AI agent returned an empty response."
            });
        }

        return res.status(200).json({ response });

    } catch (error) {
        console.error("Helpdesk Agent Error:", error.message);

        return res.status(502).json({
            error: "Unable to process your question right now."
        });
    }
});

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
    console.log(`University Helpdesk API running on port ${PORT}`);
});
