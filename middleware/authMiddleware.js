const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  // Vérifie si un token est présent dans le header
  const token = req.header("Authorization")?.split(" ")[1];
  // Format attendu : "Bearer token123"

  if (!token) {
    return res
      .status(401)
      .json({ message: "Accès refusé, aucun token fourni" });
  }

  try {
    // Vérifie et décode le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Stocke l’ID de l’utilisateur dans req.user pour l’utiliser dans les routes
    req.user = decoded.id;
    next(); // passe au prochain middleware ou à la route
  } catch (error) {
    res.status(401).json({ message: "Token invalide ou expiré" });
  }
};

module.exports = authMiddleware;
