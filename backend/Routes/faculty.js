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

router.get("/subjectName/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT sub.subjectName as subjectName FROM classroom c LEFT JOIN subjects sub ON c.subjectId = sub.subjectId WHERE c.id = ?`, [id]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/addChapter', async(req, res)=>{
    const { classroomId, chapterName, sequence } = req.body;
    try{
        await db.query('INSERT INTO chapter (classroomId, chapterName, sequence) VALUES (?, ?, ?)', [classroomId, chapterName, sequence]);
        res.status(200).json({
            message: "chapter added sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.post('/updateChapter', async(req, res)=>{
    const { chapterId, chapterName } = req.body;
    try{
        await db.query('UPDATE chapter SET chapterName = ? WHERE id = ?', [chapterName, chapterId]);
        res.status(200).json({
            message: "chapter updated sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.delete('/deleteChapter/:id', async(req, res)=>{
    const { id } = req.params;
    try{
        await db.query('DELETE FROM chapter WHERE id = ?', [id]);
        res.status(200).json({
            message: "chapter deleted sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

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

router.post('/reorder-chapters', async(req, res)=>{
    const { classroomId, chapterOrder } = req.body;
    try{
        await db.query("START TRANSACTION");
        for (let i = 0; i < chapterOrder.length; i++) {
            await db.query("UPDATE chapter SET sequence = ? WHERE id = ? ", [i+1, chapterOrder[i]]);
        }
        await db.query("COMMIT");
        res.status(200).json({
            message: "chapter reordered sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

module.exports = router;