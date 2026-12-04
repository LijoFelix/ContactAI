
const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const conversations = new Map();
const MAX_TURNS = 10;

const SYSTEM_PROMPT = `
You are ContactAI, a friendly and intelligent AI assistant.
Help users with programming, education, technology and general questions.
Use simple English and clear explanations.
Remember important details from the conversation.
Always be polite, accurate and helpful.
`;

app.post("/api/chat", async (req, res) => {
    try {
        const { conversationId, message } = req.body;

        if (
            typeof conversationId !== "string" ||
            !conversationId.trim() ||
            typeof message !== "string" ||
            !message.trim()
        ) {
            return res.status(400).json({
                error: "Please enter a valid message."
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: "Gemini API key is missing. Check your .env file."
            });
        }

        let history = conversations.get(conversationId);

        if (!history || history.turnCount >= MAX_TURNS) {
            history = {
                interactionId: null,
                turnCount: 0
            };
        }

        const requestBody = {
            model: "gemini-3.5-flash-lite",
            input: message.trim(),
            system_instruction: SYSTEM_PROMPT
        };

        if (history.interactionId) {
            requestBody.previous_interaction_id =
                history.interactionId;
        }

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/interactions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                },
                body: JSON.stringify(requestBody),
                signal: AbortSignal.timeout(30000)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(
                "Gemini API Error:",
                response.status,
                JSON.stringify(data, null, 2)
            );

            return res.status(502).json({
                error: data.error?.message ||
                    "Gemini API request failed."
            });
        }

        const reply =
            data.output_text ||
            data.steps
                ?.filter(step => step.type === "model_output")
                .flatMap(step => step.content || [])
                .filter(item => item.type === "text")
                .map(item => item.text)
                .join("")
                .trim();

        if (!reply) {
            console.error("Empty Gemini response:", data);

            return res.status(502).json({
                error: "No response received from Gemini."
            });
        }

        conversations.set(conversationId, {
            interactionId: data.id,
            turnCount: history.turnCount + 1
        });

        res.json({
            reply,
            conversationId,
            messagesInContext: (history.turnCount + 1) * 2
        });

    } catch (error) {
        console.error("Server Error:", error);

        if (
            error.name === "TimeoutError" ||
            error.name === "AbortError"
        ) {
            return res.status(504).json({
                error: "Request timed out. Please try again."
            });
        }

        res.status(500).json({
            error: "Something went wrong. Please try again."
        });
    }
});

app.listen(PORT, () => {
    console.log(`ContactAI running at http://localhost:${PORT}`);
});
