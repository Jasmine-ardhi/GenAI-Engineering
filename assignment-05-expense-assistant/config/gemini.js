
import dotenv from "dotenv";
import { ChatGoogle } from "@langchain/google";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in environment variables");
}

if (!modelName) {
    throw new Error("GEMINI_MODEL is missing in environment variables");
}

export const llm = new ChatGoogle({
    model: modelName,
    apiKey: apiKey
});
