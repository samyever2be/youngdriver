const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/adduser", (req, res) => {
  const { name, email, age, address } = req.body;

  const sql =
    "INSERT INTO users(name, email, age, address) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, age, address], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({
      id: result.insertId,
      name,
      email,
      age,
      address,
    });
  });
});

app.get("/getusers", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ✅ GET SINGLE USER (IMPORTANT)
app.get("/user/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM users WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(result[0]);
  });
});

// ✅ UPDATE USER
app.put("/edit/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, age, address } = req.body;

  const sql =
    "UPDATE users SET name=?, email=?, age=?, address=? WHERE id=?";

  db.query(sql, [name, email, age, address, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User updated successfully" });
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
