const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Farmer = require("../models/Farmer");

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
const toProfile = (f) => ({ id: f._id, name: f.name, email: f.email, phone: f.phone, language: f.language });

exports.register = async (req, res) => {
  const { name, email, phone, password } = req.body || {};
  if (!name || !email || !phone || !password || password.length < 8) {
    return res.status(400).json({ message: "Fill all fields; password needs 8+ characters" });
  }
  if (await Farmer.findOne({ email: email.toLowerCase().trim() })) {
    return res.status(409).json({ message: "Email already registered" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const farmer = await Farmer.create({ name, email, phone, passwordHash });
  res.status(201).json({ token: createToken(farmer._id), farmer: toProfile(farmer) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const farmer = await Farmer.findOne({ email: email.toLowerCase().trim() });
  if (!farmer || !(await bcrypt.compare(password, farmer.passwordHash))) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  res.json({ token: createToken(farmer._id), farmer: toProfile(farmer) });
};

exports.getProfile = async (req, res) => {
  const farmer = await Farmer.findById(req.farmerId);
  if (!farmer) return res.status(404).json({ message: "Farmer not found" });
  res.json({ farmer: toProfile(farmer) });
};

exports.updateProfile = async (req, res) => {
  const { name, phone } = req.body || {};
  if (!name || !phone) return res.status(400).json({ message: "Name and phone are required" });
  const farmer = await Farmer.findByIdAndUpdate(
    req.farmerId,
    { name, phone },
    { returnDocument: "after", runValidators: true }
  );
  if (!farmer) return res.status(404).json({ message: "Farmer not found" });
  res.json({ farmer: toProfile(farmer) });
};