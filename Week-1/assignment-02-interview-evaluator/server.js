
import express from "express";
import dotenv from "dotenv";

import { llm } from "./config/gemini.js";
import { buildEvaluationPrompt } from "./prompts/evaluationPrompt.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

// Interview evaluation endpoint
app.post("/interview/evaluate", async (req, res) => {
    try {
        const {
            topic,
            difficulty,
            question,
            candidateAnswer
        } = req.body ?? {};

        // Validate topic
        if (typeof topic !== "string" || topic.trim() === "") {
            return res.status(400).json({
                error: "Topic is required."
            });
        }

        // Validate difficulty
        if (typeof difficulty !== "string" || difficulty.trim() === "") {
            return res.status(400).json({
                error: "Difficulty is required."
            });
        }

        // Validate question
        if (typeof question !== "string" || question.trim() === "") {
            return res.status(400).json({
                error: "Interview question is required."
            });
        }

        // Validate candidate answer
        if (
            typeof candidateAnswer !== "string" ||
            candidateAnswer.trim() === ""
        ) {
            return res.status(400).json({
                error: "Candidate answer is required."
            });
        }

        // Build the evaluation prompt
        const prompt = buildEvaluationPrompt(
            topic.trim(),
            difficulty.trim(),
            question.trim(),
            candidateAnswer.trim()
        );

        // Invoke Gemini through LangChain
        const result = await llm.invoke(prompt);

        // Extract only the generated text
        const generatedText = result.text?.trim();

        // Handle empty AI response
        if (!generatedText) {
            return res.status(502).json({
                error: "Unable to generate interview feedback."
            });
        }

        // Return final feedback
        return res.status(200).json({
            response: generatedText
        });

    } catch (error) {
        console.error("Interview evaluation error:", error.message);

        return res.status(502).json({
            error: "AI service is currently unavailable. Please try again later."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Interview Evaluator API running on port ${PORT}`);
});
