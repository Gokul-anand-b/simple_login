const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'db4free.net',
  user: 'your-db-user',
  password: 'your-db-password',
  database: 'your-db-name'
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected to DB");
});

// Login route
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).send("DB error");
    if (result.length > 0) {
      res.send("Login successful 🎉");
    } else {
      res.send("Invalid credentials ❌");
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
