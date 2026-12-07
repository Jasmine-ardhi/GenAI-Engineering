
import express from "express";
import dotenv from "dotenv";

import { ai, modelName } from "./config/gemini.js";
import { buildSupportPrompt } from "./prompts/supportPrompt.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Allowed response tones
const allowedTones = ["professional", "friendly", "apologetic"];

// Customer support endpoint
app.post("/support/reply", async (req, res) => {
    try {
        const { customerName, complaint, tone } = req.body;

        // Validate customer name
        if (
            typeof customerName !== "string" ||
            customerName.trim() === ""
        ) {
            return res.status(400).json({
                error: "Customer name is required."
            });
        }

        // Validate complaint
        if (
            typeof complaint !== "string" ||
            complaint.trim() === ""
        ) {
            return res.status(400).json({
                error: "Complaint is required."
            });
        }

        // Validate tone
        if (
            typeof tone !== "string" ||
            !allowedTones.includes(tone.trim().toLowerCase())
        ) {
            return res.status(400).json({
                error: "Tone must be professional, friendly or apologetic."
            });
        }

        // Construct the prompt
        const prompt = buildSupportPrompt(
            customerName.trim(),
            complaint.trim(),
            tone.trim().toLowerCase()
        );

        // Generate response using Gemini
        const result = await ai.models.generateContent({
            model: modelName,
            contents: prompt
        });

        const generatedText = result.text?.trim();

        // Check for empty response
        if (!generatedText) {
            return res.status(502).json({
                error: "Unable to generate a support reply."
            });
        }

        // Return only the final generated text
        return res.status(200).json({
            response: generatedText
        });

    } catch (error) {
        console.error("Support API error:", error.message);

        return res.status(502).json({
            error: "AI service is currently unavailable. Please try again later."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Customer Support API running on port ${PORT}`);
});
