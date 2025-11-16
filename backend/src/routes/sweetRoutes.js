const express = require("express");
const router = express.Router();
const controller = require("../controllers/sweetController");
const { auth, adminOnly } = require("../middleware/authMiddleware");

// Public? ❌ NO
// Protected? ✅ YES — user must login
router.get("/", auth, controller.getAll);
router.get("/search", auth, controller.search);
router.get("/:id", auth, controller.getById);

// Only logged-in users can buy
router.post("/:id/purchase", auth, controller.purchase);

// Only admins can add/update/delete
router.post("/", auth, adminOnly, controller.addSweet);
router.put("/:id", auth, adminOnly, controller.updateSweet);
router.delete("/:id", auth, adminOnly, controller.deleteSweet);

module.exports = router;
