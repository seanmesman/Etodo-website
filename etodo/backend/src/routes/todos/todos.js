import { connection, app } from '../../config/db.js';
import { requireAuth } from '../../middleware/auth.js';

// Returns the tasks of the signed-in user only
app.get("/todos", requireAuth, (req, res) => {
  const query = "SELECT * FROM todo WHERE user_id = ?";
  connection.query(query, [req.user.id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Server error" });
    }
    res.json(results);
    });
});
