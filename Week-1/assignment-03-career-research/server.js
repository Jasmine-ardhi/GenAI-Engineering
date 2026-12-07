
import express from "express";
import dotenv from "dotenv";

import { careerAgent } from "./config/agent.js";
import { buildCareerPrompt } from "./prompts/careerPrompt.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(express.json());

// Extract text from the final agent message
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

// Career analysis endpoint
app.post("/career/analyze", async (req, res) => {
    try {
        const {
            targetRole,
            currentSkills,
            experienceLevel,
            location
        } = req.body ?? {};

        // Validate target role
        if (
            typeof targetRole !== "string" ||
            targetRole.trim() === ""
        ) {
            return res.status(400).json({
                error: "Target role is required."
            });
        }

        // Validate current skills
        if (
            !Array.isArray(currentSkills) ||
            !currentSkills.every(
                skill => typeof skill === "string" && skill.trim() !== ""
            )
        ) {
            return res.status(400).json({
                error: "Current skills must be an array of non-empty strings."
            });
        }

        // Validate experience level
        if (
            typeof experienceLevel !== "string" ||
            experienceLevel.trim() === ""
        ) {
            return res.status(400).json({
                error: "Experience level is required."
            });
        }

        // Validate location
        if (
            typeof location !== "string" ||
            location.trim() === ""
        ) {
            return res.status(400).json({
                error: "Location is required."
            });
        }

        // Prepare student profile
        const profile = {
            targetRole: targetRole.trim(),
            currentSkills: currentSkills.map(skill => skill.trim()),
            experienceLevel: experienceLevel.trim(),
            location: location.trim()
        };

        // Build the research instructions
        const prompt = buildCareerPrompt(profile);

        // Invoke the search-enabled agent
        const result = await careerAgent.invoke({
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });

        // Extract only the final AI response
        const response = extractFinalResponse(result.messages);

        if (!response) {
            return res.status(502).json({
                error: "The AI agent returned an empty response."
            });
        }

        return res.status(200).json({
            response
        });

    } catch (error) {
        console.error("Career analysis error:", error.message);

        return res.status(502).json({
            error: "Career research is currently unavailable. Please try again later."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Career Research API running on port ${PORT}`);
});
