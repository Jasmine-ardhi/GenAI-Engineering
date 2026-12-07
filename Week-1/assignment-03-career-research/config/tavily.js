import dotenv from "dotenv";
import { TavilySearch } from "@langchain/tavily";

dotenv.config();

const apiKey = process.env.TAVILY_API_KEY;

if (!apiKey) {
    throw new Error("TAVILY_API_KEY is missing in environment variables");
}

export const searchTool = new TavilySearch({
    maxResults: 5,
    topic: "general",
    searchDepth: "advanced",
    apiKey: apiKey
});