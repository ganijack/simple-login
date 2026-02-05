const bcrypt = require("bcrypt");
const express = require("express");
const app = express();
const db = require("./database");

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Server hidup");
});

app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `INSERT INTO users (username, password) VALUES (?, ?)`;
    db.run(query, [username, hashedPassword], function (err) {
      if (err) {
        return res.json({ message: "Username sudah terdaftar" });
      }
      res.json({ message: "Register berhasil disimpan" });
    });
  } catch (err) {
    res.json({ message: "Error hashing password" });
  }
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const query = `SELECT * FROM users WHERE username = ?`;
  db.get(query, [username], async (err, user) => {
    if (err) {
      return res.json({ message: "Server error" });
    }

    if (!user) {
      return res.json({ message: "User tidak ditemukan" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({ message: "Password salah" });
    }

    res.json({ message: "Login berhasil" });
  });
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
