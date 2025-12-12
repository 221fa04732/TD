const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../storeTopic/db");
require("dotenv").config(); // For environment variables

// JWT Secret Key
const JWT_SECRET = process.env.JWT_SECRET || "deepak";
// User Registration
router.post("/register", async (req, res) => {
  const { batch, discipline, email, name, password, program, registrationNo, section, semester} = req.body;
  try {
    // Step 1: Check if username already exists
    const checkQuery = "SELECT * FROM students WHERE regNo = ?";
    db.query(checkQuery, [registrationNo], async (err, results) => {
      if (err) {
        console.error("Error checking existing user:", err);
        return res.status(500).json({ message: "Server error" });
      }

      if (results.length > 0) {
        return res.status(400).json({ message: "Username already exists" });
      }

      // Step 2: Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Step 3: Insert the user
      const insertQuery =
        "INSERT INTO students (regNo, name, password, email, program, descipline, semester, batch, section) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
      db.query(
        insertQuery,
        [registrationNo, name, hashedPassword, email, program, discipline, semester, batch, section],
        (err) => {  
          if (err) {
            console.error("Error inserting user:", err);
            return res.status(500).json({ message: "Registration failed" });
          }
          res.status(201).json({ message: "User registered successfully!" });
        }
      );
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


router.post('/login', async (req, res) => {
  const { username, password, role } = req.body;
  if(role == 'student'){
    try{
      const query = 'SELECT * FROM students WHERE regNo = ?';
      db.query(query, [username], async (err, results) => {
        if (err || !results || results.length == 0 ) {
          res.status(500).json({ message: 'Error logging in' });
          return;
        }
        const isMatch = await bcrypt.compare(password, results[0].password);
        if (isMatch) {
          const token = jwt.sign({ 
              id: results[0].id, 
              username: results[0].regNo, 
              role: role 
            },
            process.env.JWT_SECRET,
          );
          res.json({ message: 'Login successful!', success: true, token, role, username });
        } 
        else {
          res.status(401).json({ message: 'Invalid credentials', success: false });
        }
      })
    }
    catch(e){
      res.status(500).json({ message: 'Error logging in' });
    }          
  }   
  if(role == 'faculty'){
    try{
      const query = 'SELECT * FROM faculty WHERE facultyCode = ?';
      db.query(query, [username], async (err, results) => {
        if (err || !results || results.length == 0 ) {
          res.status(500).json({ message: 'Error logging in' });
          return;
        }
        const isMatch = await bcrypt.compare(password, results[0].password);
        if (isMatch) {
          const token = jwt.sign({ 
              id: results[0].id, 
              username: results[0].facultyCode, 
              role: role 
            },
            process.env.JWT_SECRET,
          );
          res.json({ message: 'Login successful!', success: true, token, role, username });
        } 
        else {
          res.status(401).json({ message: 'Invalid credentials', success: false });
        }
      })
    }
    catch(e){
      res.status(500).json({ message: 'Error logging in' });
    }          
  } 
  if(role == 'admin'){
    try{
      const query = 'SELECT * FROM admin WHERE userName = ?';
      db.query(query, [username], async (err, results) => {
        if (err || !results || results.length == 0 ) {
          res.status(500).json({ message: 'Error logging in' });
          return;
        }
        const isMatch = await bcrypt.compare(password, results[0].password);
        if (isMatch) {
          const token = jwt.sign({ 
              id: results[0].id, 
              username: results[0].userName, 
              role: role 
            },
            process.env.JWT_SECRET,
          );
          res.json({ message: 'Login successful!', success: true, token, role, username });
        } 
        else {
          res.status(401).json({ message: 'Invalid credentials', success: false });
        }
      })
    }
    catch(e){
      res.status(500).json({ message: 'Error logging in' });
    }          
  } 
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Extract token from "Bearer <token>"

  if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.', success: false });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) {
          return res.status(403).json({ message: 'Invalid or expired token.', success: false });
      }

      req.user = user; // Attach the user payload to the request object
      next(); // Proceed to the next middleware or route handler
  });
};

// Protected route
router.get('/protected', authenticateToken, (req, res) => {
  res.json({ message: `Welcome, ${req.user.username}!, user: req.user` });
});

module.exports = router;