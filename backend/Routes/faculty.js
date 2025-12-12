const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/classroom/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`
    SELECT 
        c.id as classroomId,
        s.sectionName as sectionName,
        b.batchName as batchName,
        sub.subjectCode as subjectCode,
        sub.subjectName as subjectName
    FROM classroom c
    LEFT JOIN section s ON c.sectionId = s.id
    LEFT JOIN batch b ON s.batchId = b.id
    LEFT JOIN subjects sub ON c.subjectId = sub.subjectId
    WHERE c.facultyId = ?
`, [id]);
        
        res.json({ 
            result
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;