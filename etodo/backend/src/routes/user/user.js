import { connection, app } from '../../config/db.js';
import { requireAuth } from '../../middleware/auth.js';

// Returns the signed-in user, without the password hash
app.get("/user", requireAuth, (req, res) => {
    const query = "SELECT id, email, name, firstname, created_at FROM users WHERE id = ?";
    connection.query(query, [req.user.id], (err, results) => {
    if (err) {
        return res.status(500).json({ error: "Server error" });
    }
    if (results.length === 0) {
        return res.status(404).json({ message: "User not found" });
    }
    res.json(results[0]);
    });
});
