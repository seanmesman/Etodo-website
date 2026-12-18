import { app, jwt, privatekey } from '../config/db.js';

// Checks the "Authorization: Bearer <token>" header and puts the token payload in req.user
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Token manquant" });

  const token = authHeader.split(" ")[1];
  try {
    req.user = jwt.verify(token, privatekey);
    next();
  } catch (err) {
    res.status(401).json({ message: "Session expirée, veuillez vous reconnecter" });
  }
}

app.get("/protected", requireAuth, (req, res) => {
  res.json({ message: "OK", user: req.user });
});
