const express = require("express");
const router = express.Router();
const db = require("../config/db"); // Promise-based MySQL pool

// ================= Courses =================

// Get all courses
router.get("/courses", async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM courses");
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new course
router.post("/courses", async (req, res) => {
  const { courseName } = req.body;
  try {
    await db.query("INSERT INTO courses (courseName) VALUES (?)", [courseName]);
    res.json({ message: "Course added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a course
router.put("/courses/:id", async (req, res) => {
  const { id } = req.params;
  const { courseName } = req.body;
  try {
    await db.query("UPDATE courses SET courseName = ? WHERE courseId = ?", [courseName, id]);
    res.json({ message: "Course updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a course
router.delete("/courses/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM courses WHERE courseId = ?", [id]);
    res.json({ message: "Course deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= Branches =================
// API to fetch branches by course
router.get("/branches/:courseId", async (req, res) => {
  const { courseId } = req.params;

  try {
    const [results] = await db.query(
      "SELECT branchId, branchName FROM branches WHERE courseId = ?",
      [courseId]
    );

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "No branches found for this course" });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new branch under a course
router.post("/branches", async (req, res) => {
  const { branchName, courseId } = req.body;
  try {
    await db.query("INSERT INTO branches (branchName, courseId) VALUES (?, ?)", [branchName, courseId]);
    res.json({ message: "Branch added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a branch
router.put("/branches/:id", async (req, res) => {
  const { id } = req.params;
  const { branchName } = req.body;
  try {
    await db.query("UPDATE branches SET branchName = ? WHERE branchId = ?", [branchName, id]);
    res.json({ message: "Branch updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a branch
router.delete("/branches/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM branches WHERE branchId = ?", [id]);
    res.json({ message: "Branch deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= Semesters =================
// API to fetch semesters by branch
router.get("/semesters/:branchId", async (req, res) => {
  const { branchId } = req.params;

  try {
    const [results] = await db.query(
      "SELECT * FROM semesters WHERE branchId = ?",
      [branchId]
    );

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "No semesters found for this branch" });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a semester
router.post("/semesters", async (req, res) => {
  const { semesterName, branchId } = req.body;
  try {
    await db.query("INSERT INTO semesters (semesterName, branchId) VALUES (?, ?)", [semesterName, branchId]);
    res.json({ message: "Semester added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update semester
router.put("/semesters/:id", async (req, res) => {
  const { id } = req.params;
  const { semesterName } = req.body;
  try {
    await db.query("UPDATE semesters SET semesterName = ? WHERE semesterId = ?", [semesterName, id]);
    res.json({ message: "Semester updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete semester
router.delete("/semesters/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM semesters WHERE semesterId = ?", [id]);
    res.json({ message: "Semester deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= Subjects =================

// Get all subjects
router.get("/subjects/:semesterId", async (req, res) => {
  const { semesterId } = req.params;

  try {
    const [results] = await db.query(
      "SELECT * FROM subjects WHERE semesterId = ?",
      [semesterId]
    );

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "No subjects found for this semester" });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/subjects", async (req, res) => {
  try {
    const [results] = await db.query(
      "SELECT * FROM subjects"
    );

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "No subjects found for this semester" });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a subject
router.post("/subjects", async (req, res) => {
  const { subjectName, subjectCode, branchId, semesterId } = req.body;
  try {
    await db.query(
      "INSERT INTO subjects (subjectName, branchId, semesterId, subjectCode) VALUES (?, ?, ?, ?)",
      [subjectName, branchId, semesterId, subjectCode]
    );
    res.json({ message: "Subject added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a subject
router.put("/subjects/:id", async (req, res) => {
  const { id } = req.params;
  const { subjectName } = req.body;
  const { subjectCode } = req.body;
  try {
    await db.query("UPDATE subjects SET subjectName = ?, subjectCode= ? WHERE subjectId = ?", [subjectName, subjectCode, id]);
    res.json({ message: "Subject updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a subject
router.delete("/subjects/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM subjects WHERE subjectId = ?", [id]);
    res.json({ message: "Subject deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/faculty", async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM faculty");
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } 
  });

router.get("/admin-dashboard", async (req, res) => {
  try {
    const branch = await db.query("SELECT COUNT(*) FROM branches")
    const courses = await db.query("SELECT COUNT(*) FROM courses")
    const faculty = await db.query("SELECT COUNT(*) FROM faculty")
    const users = await db.query("SELECT COUNT(*) FROM students")
    const subjects = await db.query("SELECT COUNT(*) FROM subjects")
    const nptel_videos = await db.query("SELECT COUNT(*) FROM nptel_videos")
    const batches = await db.query("SELECT COUNT(*) FROM batch")
    const section = await db.query("SELECT COUNT(*) FROM section")
    const classroom = await db.query("SELECT COUNT(*) FROM classroom")
    const vfstr_video = await db.query('SELECT COUNT(*) FROM vfstr_video')
    res.json({
      branch,
      courses,
      faculty,
      users,
      subjects,
      nptel_videos,
      batches,
      section,
      classroom,
      vfstr_video
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } 
});

router.get("/alluser", async (req, res) => {
  try {
    const [results] = await db.query("SELECT id, regNo, email, name FROM students");
    res.json({
      data: results
    });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching users from database"
    });
  }
});

router.delete("/deleteUser/:id", async (req, res) => {
  const id = req.params.id;
  try {
  const [result] = await db.query("DELETE FROM students WHERE id = ?", [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({
      message: "No student found with that ID"
    });
  }
  res.json({
    message: "User deleted successfully"
  });
} catch (err) {
  console.error(err);
  res.status(500).json({
    message: "Error while deleting user's info"
  });
}

});

router.get("/batches", async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM batch");
    res.json({
      data: results
    });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching batch from database"
    });
  }
});

router.post("/batches", async (req, res) => {
  const { batchName } = req.body;
  try {
    await db.query(
      "INSERT INTO batch (batchName) VALUES (?)",
      [batchName]
    );
    res.json({ message: "batch added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/batches/:id", async (req, res) => {
  const { id } = req.params;
  const { batchName } = req.body;
  try {
    await db.query("UPDATE batch SET batchName = ? WHERE id = ?", [batchName, id]);
    res.json({ message: "batch updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/batches/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM batch WHERE id = ?", [id]);
    res.json({ message: "batch deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/sections", async (req, res) => {
  const { semId, batchId } = req.query;
  try {
    const [result] = await db.query("SELECT * FROM section WHERE semesterId = ? AND batchId = ?", [semId, batchId]);
    res.json({ 
      result
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/sections", async (req, res) => {
  const { sectionName, semesterId, batchId } = req.body;
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [result1] = await connection.query(
      "INSERT INTO section (sectionName, semesterId, batchId) VALUES (?, ?, ?)",
      [sectionName, semesterId, batchId]
    );
    const sectionId = result1.insertId;
    const [subjects] = await connection.query(
      "SELECT subjectId FROM subjects WHERE semesterId = ?",
      [semesterId]
    );
    if (subjects.length > 0) {
      const classroomValues = subjects.map(subject => [sectionId, subject.subjectId]);
      await connection.query(
        "INSERT INTO classroom (sectionId, subjectId) VALUES ?",
        [classroomValues]
      );
    }
    await connection.commit();
    res.json({ 
      message: "Section added successfully", 
      sectionId: sectionId,
      subjectsAdded: subjects.length 
    });

  } 
  catch (err) {
    if (connection) {
      await connection.rollback();
    }
    console.error("Error adding section:", err);
  } 
  finally {
    if (connection) {
      connection.release();
    }
  }
});

router.put("/sections/:id", async (req, res) => {
  const { id } = req.params;
  const { sectionName } = req.body;
  try {
    const [result] = await db.query("UPDATE section SET sectionName = ? WHERE id = ?", [sectionName, id]);
    res.json({ message: "section updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/sections/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM section WHERE id = ?", [id]);
    res.json({ message: "section deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/classroom/:id", async (req, res) => {
  const { id: sectionId } = req.params;

  try {
    const [result] = await db.query(
      `SELECT 
         classroom.id AS id,
         subjects.subjectName,
         subjects.subjectCode,
         classroom.facultyId as facultyId
       FROM classroom
       JOIN subjects
         ON classroom.subjectId = subjects.subjectId
       WHERE classroom.sectionId = ?`,
      [sectionId]
    );
    res.json(result);
  } 
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/classroom/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM classroom WHERE id = ?", [id]);
    res.json({ 
      message: "classroom deleted successfully" 
    });
  } 
  catch (err) {
    res.status(500).json({ 
      error: err.message 
    });
  }
});

router.put("/classroom/assign-faculty", async (req, res) => {
  const { facultyId, classroomId } = req.body;
  try {
    await db.query("UPDATE classroom SET facultyId = ? WHERE id = ?", [facultyId, classroomId]);
    res.json({ 
      message: "faculty added successfully" 
    });
  } 
  catch (err) {
    res.status(500).json({ 
      error: err.message 
    });
  }
});

router.delete("/classroom/faculty/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("UPDATE classroom SET facultyId = NULL WHERE id = ?", [id]);
    res.json({ 
      message: "faculty removed successfully" 
    });
  } 
  catch (err) {
    res.status(500).json({ 
      error: err.message 
    });
  }
});



router.get("/allSubject", async (req, res) => {
  try {
    const [result] = await db.query("SELECT subjectId, subjectName, subjectCode FROM subjects");
    res.json({ 
      result
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/classroom/add-subject", async (req, res) => {
  const { sectionId, subjectId } = req.body;
  try {
    await db.query("INSERT INTO classroom (sectionId, subjectId) VALUES (?, ?)", [sectionId, subjectId]);
    res.json({ 
      message: "subject added successfully" 
    });
  } 
  catch (err) {
    res.status(500).json({ 
      error: err.message 
    });
  }
});

router.post("/add-nptel-videos", async (req, res) => {
  const { title, subCode } = req.body;
  try {
    await db.query("INSERT INTO nptel_videos (title, subjectCode) VALUES (?, ?)", [title, subCode]);
    res.json({ 
      message: "video added successfully" 
    });
  } 
  catch (err) {
    res.status(500).json({ 
      error: err.message 
    });
  }
});


router.post("/add-vfstr-videos", async (req, res) => {
  const { title, subCode } = req.body;
  try {
    await db.query("INSERT INTO vfstr_video (title, subjectCode) VALUES (?, ?)", [title, subCode]);
    res.json({ 
      message: "video added successfully" 
    });
  } 
  catch (err) {
    res.status(500).json({ 
      error: err.message 
    });
  }
});

module.exports = router;
