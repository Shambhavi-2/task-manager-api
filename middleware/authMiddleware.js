const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  console.log("HEADER:", req.headers.authorization); // DEBUG

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ msg: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    console.log("TOKEN:", token); // DEBUG

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("DECODED:", decoded); // DEBUG

    req.user = decoded.id;

    next();
  } catch (error) {
    console.log("ERROR:", error.message); // DEBUG
    res.status(401).json({ msg: "Invalid token" });
  }
};

module.exports = authMiddleware;
