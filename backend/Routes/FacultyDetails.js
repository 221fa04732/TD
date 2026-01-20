const express = require("express");
const router = express.Router();
const db = require("../storeTopic/db");
const bcrypt = require('bcrypt')

// API to Handle Faculty-Photo-Upload
router.post("/faculty-register", async(req, res) => {
  const {username, password, name, email} = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO faculty (name,	email,	password,	facultyCode) VALUES (?, ?, ?, ? ,?)";
  db.query(sql, [name, email, hashedPassword, username], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "File uploaded successfully"});
  });
});

// Get all faculties
router.get('/fetch-faculty', async (req, res) => {
  try {
    const query = "SELECT * FROM faculty";
    db.query(query, (err, result) => {
      if (err) {
        res.status(500).json({ message: 'Error fetching faculties' });
      } else {
        res.json(result);
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching faculties' });
  }
});

// Delete faculties
router.delete('/delete-faculty/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const query = "DELETE FROM faculty WHERE id = ?";
    db.query(query, [id], (err, result) => {
      if (err) {
        res.status(500).json({ message: 'Error deleting faculty' });
      } else {
        res.status(201).json({ message: 'deleted successfully' });
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting faculty' });
  }
});

module.exports = router;
