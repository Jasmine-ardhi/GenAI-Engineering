
import express from "express";
import dotenv from "dotenv";

import { expenseAgent } from "./config/agent.js";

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

app.post("/expenses/chat", async (req, res) => {
    try {
        const { prompt } = req.body ?? {};

        if (typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                error: "A non-empty prompt is required."
            });
        }

        console.log("\nUser Question:", prompt);

        const result = await expenseAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: prompt.trim()
                }
            ]
        });

        // Log tool calls and results in the terminal
        for (const message of result.messages) {
            if (message.tool_calls?.length) {
                console.log("\nTool Calls:", message.tool_calls);
            }

            if (message.type === "tool") {
                console.log("\nTool Result:", message.content);
            }
        }

        const response = extractFinalResponse(result.messages);

        if (!response) {
            return res.status(502).json({
                error: "The AI agent returned an empty response."
            });
        }

        return res.status(200).json({ response });

    } catch (error) {
        console.error("Expense Agent Error:", error.message);

        return res.status(502).json({
            error: "Unable to process your expense question right now."
        });
    }
});

const PORT = process.env.PORT || 5004;

app.listen(PORT, () => {
    console.log(`Expense Assistant API running on port ${PORT}`);
});
