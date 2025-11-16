const express = require("express");
const router = express.Router();

const { register, login, makeAdmin, me } = require("../controllers/authController");
const { auth, adminOnly } = require("../middleware/authMiddleware");

// PUBLIC ROUTES
router.post("/register", register);
router.post("/login", login);

// CHECK LOGGED IN USER
router.get("/me", auth, me);

// MAKE ADMIN (optional)
router.post("/make-admin", auth, adminOnly, makeAdmin);

module.exports = router;
