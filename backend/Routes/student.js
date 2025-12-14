const express = require("express");
const router = express.Router();
const db = require("../config/db");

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

module.exports = router;