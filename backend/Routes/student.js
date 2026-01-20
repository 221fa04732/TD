const express = require('express')
const router = express.Router();
const db = require("../config/db");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

router.get('/info/:id', async(req, res)=>{
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT section FROM students WHERE regNo = ?`, [id]);
        res.json({ 
            result
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }       
})

router.get("/classroom/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`
    SELECT 
        c.id as classroomId,
        sub.subjectCode as subjectCode,
        sub.subjectName as subjectName
    FROM classroom c
    LEFT JOIN subjects sub ON c.subjectId = sub.subjectId
    WHERE c.sectionId = ?
`, [id]);
        
        res.json({ 
            result
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/subjectName/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT sub.subjectName as subjectName, sub.subjectCode as subjectCode FROM classroom c LEFT JOIN subjects sub ON c.subjectId = sub.subjectId WHERE c.id = ?`, [id]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/chapter/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT * FROM chapter WHERE classroomId = ? ORDER BY sequence ASC`, [id]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/topic/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT * FROM topic WHERE chapterId = ? ORDER BY sequence ASC`, [id]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/subtopic/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT * FROM subtopic WHERE topicId = ? ORDER BY sequence ASC`, [id]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/content/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT * FROM content WHERE subtopicId = ?`, [id]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post("/chat", async (req, res) => {
  try {
    const { query , previousChat } = req.body;

    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    const systemPrompt = `
        You are an educational AI assistant.

        Your responsibilities:
        - Answer the user's question clearly and accurately.
        - Adapt the explanation to the learner's level if possible.
        - Use previous chat context ONLY if it helps clarify the current question.
        - Keep responses structured and easy to understand.
        - Avoid unnecessary verbosity.
        - Do not fabricate facts.
        - If the question is unclear, ask for clarification.

        Context:
        Previous conversation may be provided for reference.`;

        const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            {
            role: "user",
            parts: [
                {
                text: `
                    SYSTEM_PROMPT:
                    ${systemPrompt}

                    PREVIOUS_CHAT:
                    ${JSON.stringify(previousChat || [])}

                    USER_QUERY:
                    ${query} `,
                },
            ],
            },
        ],
        });

        return res.status(200).json({
        answer: response.text?.trim(),
        });
    } 
    catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;