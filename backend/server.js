const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      
  password: "Pavan@25",  
  database: "maindb" 
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

// Create table
app.post("/createTable", (req, res) => {
  const { tableName } = req.body;
  const sql = `
    CREATE TABLE IF NOT EXISTS ${tableName} (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100),
      phonenumber VARCHAR(20),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `;
  db.query(sql, (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: `Table ${tableName} created successfully!` });
  });
});

// Get all records
app.get("/records/:table", (req, res) => {
  const sql = `SELECT * FROM ${req.params.table}`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.send(results);
  });
});

// Insert record
app.post("/insert/:table", (req, res) => {
  const { name, email, phonenumber } = req.body;
  const sql = `INSERT INTO ${req.params.table} (name, email, phonenumber) VALUES (?, ?, ?)`;
  db.query(sql, [name, email, phonenumber], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Record inserted!", id: result.insertId });
  });
});

// Delete record
app.delete("/delete/:table/:id", (req, res) => {
  const sql = `DELETE FROM ${req.params.table} WHERE id = ?`;
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Record deleted!" });
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
