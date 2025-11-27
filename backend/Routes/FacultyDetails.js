const express = require("express");
const router = express.Router();
const db = require("../storeTopic/db");
const multer = require("multer");
const path = require("path");
const bcrypt = require('bcrypt')

// Define the directory where images are stored
const IMAGE_DIRECTORY = "D:/Videos/Faculty_Photo";

// Multer Storage Setup
const storage = multer.diskStorage({
  destination: IMAGE_DIRECTORY,
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// API to Handle Faculty-Photo-Upload
router.post("/faculty-register", upload.single("file"), async(req, res) => {
  const {username, password, name, email} = req.body;
  const fileName = req.file? req.file.filename : null;
  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO faculty (name,	photo,	email,	password,	facultyCode) VALUES (?, ?, ?, ? ,?)";
  db.query(sql, [name, fileName, email, hashedPassword, username], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "File uploaded successfully"});
  });
});


// API to get faculty image by name
// API to get faculty image by facultyCode
router.get("/faculty/image/:facultyCode", (req, res) => {
  const facultyCode = req.params.facultyCode;  // e.g. "31031"

  const query = `SELECT photo FROM faculty WHERE facultyCode = ? LIMIT 1`;

  db.query(query, [facultyCode], (err, result) => {
    if (err) {
      console.error("Error fetching faculty image:", err);
      return res.status(500).json({ message: "Server error" });
    }

    if (result.length === 0) {
      console.log("No faculty found with code:", facultyCode);
      return res.status(404).json({ message: "Faculty image not found" });
    }

    const imageName = result[0].photo;
    const imagePath = path.join(IMAGE_DIRECTORY, imageName);
    console.log("Sending image:", imagePath);

    res.sendFile(imagePath, (err) => {
      if (err) {
        console.error("Error sending file:", err);
        res.status(404).send("File not found");
      }
    });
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
