const { connection, app, bcrypt, jwt, privatekey } = require("../../config/db.js");

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Tous les champs sont requis." });
  }

  const query = "SELECT * FROM users WHERE email = ?";
  connection.query(query, [email], (err, rows) => {
    if (err) return res.status(500).json({ error: "Server error" });

    if (!rows || rows.length === 0) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const user = rows[0];

    bcrypt.compare(password, user.password, (err, match) => {
      if (err) return res.status(500).json({ error: "Server error" });

      if (!match) return res.status(401).json({ message: "Invalid Credentials" });

      const token = jwt.sign(
        { id: user.id, email: user.email },
        privatekey,
        { algorithm: "HS256", expiresIn: 60 * 60 } // 1h
      );

      return res.status(200).json({
        success: true,
        message: "Successfully connected",
        token: token
      });
    });
  });
});


app.post('/register', async (req, res) => {
  const { email, name, firstname, password } = req.body;

  if (!email || !password || !name || !firstname) {
  return res.status(400).json({ error: "Fill all inputs" });
  }

  const hash = await bcrypt.hash(password, 10);

  const checkdupemail = "SELECT * FROM users WHERE email = ?";
  connection.query(checkdupemail, [email], async (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Server error" });
    } 

    if (rows.length > 0) {
      return res.status(409).json({ message: "Account already exists" });
    }

    const sql = "INSERT INTO users (email, password, name, firstname) VALUES (?, ?, ?, ?)";
    connection.query(sql, [email, hash, name, firstname], async (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Server error" });
      } 
      return res.status(200).json({ 
        success: true, 
        message: "Account created"
      });
    });
  });
});