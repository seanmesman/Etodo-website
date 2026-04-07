import { connection, app, jwt } from '../../config/db.js';

app.get("/user", (req, res) => {
    const query = "SELECT * FROM users";
    connection.query(query, async (err, results) => {
    if (err) {
        return res.status(500).json({ error: "Server error" });
    }
    res.json(results);
    });
});