
import express from "express";
import dotenv from "dotenv";
import { shoppingAgent } from "./config/agent.js";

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

app.post("/shopping/chat", async (req, res) => {
  try {
    const { prompt } = req.body ?? {};

    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        error: "A non-empty prompt is required."
      });
    }

    const result = await shoppingAgent.invoke({
      messages: [
        {
          role: "user",
          content: prompt.trim()
        }
      ]
    });

    // Log agent tool execution in the terminal.
    for (const message of result.messages) {
      if (message.tool_calls?.length) {
        console.log("\nAgent Tool Calls:");
        console.log(JSON.stringify(message.tool_calls, null, 2));
      }

      if (message.type === "tool") {
        console.log("\nTool Result:");
        console.log(message.content);
      }
    }

    const response = extractFinalResponse(result.messages);

    if (!response) {
      return res.status(502).json({
        error: "The shopping assistant could not generate a response."
      });
    }

    return res.status(200).json({ response });

  } catch (error) {
    console.error("Shopping assistant error:", error.message);

    return res.status(502).json({
      error: "The shopping assistant is temporarily unavailable."
    });
  }
});

const PORT = process.env.PORT || 5005;

app.listen(PORT, () => {
  console.log(`Shopping Advisor API running on port ${PORT}`);
});
