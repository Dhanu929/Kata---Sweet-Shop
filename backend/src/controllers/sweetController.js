// src/controllers/sweetController.js
const Sweet = require("../models/sweetModel");

// Add sweet (admin or regular depending on your design)
exports.addSweet = async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;
    const sweetExists = await Sweet.findOne({ name });
    if (sweetExists) return res.status(400).json({ error: "Sweet already exists" });

    const sweet = await Sweet.create({
      name,
      category,
      price,
      quantity,
      createdBy: req.user ? req.user.id : undefined
    });

    res.status(201).json(sweet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const sweets = await Sweet.find();
    res.status(200).json(sweets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const s = await Sweet.findById(req.params.id);
    if (!s) return res.status(404).json({ error: "Not found" });
    res.json(s);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.search = async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;
    const filter = {};
    if (q) filter.name = { $regex: q, $options: "i" };
    if (category) filter.category = category;
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);

    const results = await Sweet.find(filter);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateSweet = async (req, res) => {
  try {
    const s = await Sweet.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!s) return res.status(404).json({ error: "Not found" });
    res.json(s);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteSweet = async (req, res) => {
  try {
    const s = await Sweet.findByIdAndDelete(req.params.id);
    if (!s) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.purchase = async (req, res) => {
  try {
    const s = await Sweet.findById(req.params.id);
    if (!s) return res.status(404).json({ error: "Not found" });
    if (s.quantity <= 0) return res.status(400).json({ error: "Out of stock" });
    s.quantity -= 1;
    await s.save();
    res.json(s);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.restock = async (req, res) => {
  try {
    const { amount } = req.body;
    const s = await Sweet.findById(req.params.id);
    if (!s) return res.status(404).json({ error: "Not found" });
    s.quantity += Number(amount || 1);
    await s.save();
    res.json(s);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
