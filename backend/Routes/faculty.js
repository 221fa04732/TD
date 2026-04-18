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
        const [result] = await db.query(`SELECT sub.subjectName as subjectName, sub.subjectCode as subjectCode FROM classroom c LEFT JOIN subjects sub ON c.subjectId = sub.subjectId WHERE c.id = ?`, [id]);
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
    const { chapterOrder } = req.body;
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

router.post('/addTopic', async(req, res)=>{
    const { chapterId, sequence, topicName } = req.body;
    try{
        await db.query('INSERT INTO topic (chapterId, topicName, sequence) VALUES (?, ?, ?)', [chapterId, topicName, sequence]);
        res.status(200).json({
            message: "topic added sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.post('/reorder-topic', async(req, res)=>{
    const { topicOrder } = req.body;
    try{
        await db.query("START TRANSACTION");
        for (let i = 0; i < topicOrder.length; i++) {
            await db.query("UPDATE topic SET sequence = ? WHERE id = ? ", [i+1, topicOrder[i]]);
        }
        await db.query("COMMIT");
        res.status(200).json({
            message: "topic reordered sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.post('/updateTopic', async(req, res)=>{
    const { TopicId, topicName } = req.body;
    try{
        await db.query('UPDATE topic SET topicName = ? WHERE id = ?', [topicName, TopicId]);
        res.status(200).json({
            message: "topic updated sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.delete('/deleteTopic/:id', async(req, res)=>{
    const { id } = req.params;
    try{
        await db.query('DELETE FROM topic WHERE id = ?', [id]);
        res.status(200).json({
            message: "topic deleted sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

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

router.post('/addSubtopic', async(req, res)=>{
    const { topicId, subtopicName, sequence } = req.body;
    try{
        await db.query('INSERT INTO subtopic (topicId, subtopicName, sequence) VALUES (?, ?, ?)', [topicId, subtopicName, sequence]);
        res.status(200).json({
            message: "subtopic added sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.post('/reorder-subtopic', async(req, res)=>{
    const { subtopicOrder } = req.body;
    try{
        await db.query("START TRANSACTION");
        for (let i = 0; i < subtopicOrder.length; i++) {
            await db.query("UPDATE subtopic SET sequence = ? WHERE id = ? ", [i+1, subtopicOrder[i]]);
        }
        await db.query("COMMIT");
        res.status(200).json({
            message: "subtopic reordered sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.post('/updateSubtopic', async(req, res)=>{
    const { subtopicId, subtopicName } = req.body;
    try{
        await db.query('UPDATE subtopic SET subtopicName = ? WHERE id = ?', [subtopicName, subtopicId]);
        res.status(200).json({
            message: "subtopic updated sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.delete('/deleteSubtopic/:id', async(req, res)=>{
    const { id } = req.params;
    try{
        await db.query('DELETE FROM subtopic WHERE id = ?', [id]);
        res.status(200).json({
            message: "subtopic deleted sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.get('/standardBook/:id', async(req, res)=>{
    const { id } = req.params;
    try{
        const [result] = await db.query('SELECT * FROM standard_book WHERE classroom_id = ?', [id]);
        if(result.length===0){
            throw new Error("standard book not uploaded");
        }
        res.status(200).json({
            result
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.post('/standardBook/assign', async(req, res)=>{
    const { book_id, classroomId, book_name } = req.body;
    try{
        await db.query('INSERT INTO standard_book (book_id, classroom_id, book_name) VALUES (?, ?, ?)', [book_id, classroomId, book_name]);
        res.status(200).json({
            message: "standard book assigned sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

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

router.get("/subtopicName/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query(`SELECT subtopicName FROM subtopic WHERE id = ?`, [id]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/addContent', async(req, res)=>{
    const { subtopicId, level, title, description, link, contentType, facultyName } = req.body;
    try{
        await db.query('INSERT INTO content (subtopicId, level, title, description, link, contentType, facultyName) VALUES (?, ?, ?, ?, ?, ?, ?)', [subtopicId, level, title, description, link, contentType, facultyName]);
        res.status(200).json({
            message: "content added sucessfully"
        })
    }
    catch(e){
        res.status(500).json({
            error : e.message
        })
    }
})

router.get("/nptel-videos/:subjectCode", async (req, res) => {
    const { subjectCode } = req.params;
    try {
        const [result] = await db.query(`SELECT id, title FROM nptel_videos WHERE subjectCode = ? `, [subjectCode]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/nptel/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query(
      `
      SELECT 
        n.id,
        n.title,
        s.subjectName
      FROM nptel_videos n
      JOIN subjects s 
        ON n.subjectCode = s.subjectCode
      WHERE n.id = ?
      `,
      [id]
    );

    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/vfstr-videos/:subjectCode", async (req, res) => {
    const { subjectCode } = req.params;
    try {
        const [result] = await db.query(`SELECT id, title FROM vfstr_video WHERE subjectCode = ? `, [subjectCode]);
        res.json({ 
            result
        });
    } 
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/vfstr/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query(
      `
      SELECT 
        v.id,
        v.title,
        s.subjectName
      FROM vfstr_video v
      JOIN subjects s 
        ON v.subjectCode = s.subjectCode
      WHERE v.id = ?
      `,
      [id]
    );

    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;