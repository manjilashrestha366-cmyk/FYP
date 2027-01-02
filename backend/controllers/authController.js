const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Farmer = require("../models/Farmer");

const { validateName, validateEmail, validatePhone, validatePassword } = Farmer.validators;

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
const toProfile = (f) => ({ id: f._id, name: f.name, email: f.email, phone: f.phone, language: f.language });

const getFirstValidationMessage = (error) => {
  const first = Object.values(error.errors || {})[0];
  return first?.message || "Invalid input data";
};

exports.register = async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body || {};

    const errors = {};
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const phoneError = validatePhone(phone);
    const passwordError = validatePassword(password);

    if (nameError) errors.name = nameError;
    if (emailError) errors.email = emailError;
    if (phoneError) errors.phone = phoneError;
    if (passwordError) errors.password = passwordError;
    if (confirmPassword !== undefined) {
      if (typeof confirmPassword !== "string" || !confirmPassword) {
        errors.confirmPassword = "Please confirm your password";
      } else if (!passwordError && password !== confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: Object.values(errors)[0], errors });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    if (await Farmer.findOne({ email: cleanEmail })) {
      return res.status(409).json({
        message: "Email already registered",
        errors: { email: "Email already registered" },
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const farmer = await Farmer.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      passwordHash,
    });

    res.status(201).json({ token: createToken(farmer._id), farmer: toProfile(farmer) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered",
        errors: { email: "Email already registered" },
      });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: getFirstValidationMessage(error) });
    }
    console.error("Register error:", error.message);
    res.status(500).json({ message: "Registration failed. Please try again." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    const errors = {};
    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;
    if (typeof password !== "string" || !password.trim()) {
      errors.password = "Password is required";
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: Object.values(errors)[0], errors });
    }

    const cleanEmail = email.trim().toLowerCase();
    const farmer = await Farmer.findOne({ email: cleanEmail });
    if (!farmer || !(await bcrypt.compare(password, farmer.passwordHash))) {
      return res.status(401).json({ message: "Wrong email or password" });
    }

    res.json({ token: createToken(farmer._id), farmer: toProfile(farmer) });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Login failed. Please try again." });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.farmerId);
    if (!farmer) return res.status(404).json({ message: "Farmer not found" });
    res.json({ farmer: toProfile(farmer) });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(401).json({ message: "Please log in again" });
    }
    console.error("Get profile error:", error.message);
    res.status(500).json({ message: "Could not load profile" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body || {};

    const errors = {};
    const nameError = validateName(name);
    const phoneError = validatePhone(phone);
    if (nameError) errors.name = nameError;
    if (phoneError) errors.phone = phoneError;

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: Object.values(errors)[0], errors });
    }

    const farmer = await Farmer.findByIdAndUpdate(
      req.farmerId,
      { name: name.trim(), phone: phone.trim() },
      { returnDocument: "after", runValidators: true }
    );
    if (!farmer) return res.status(404).json({ message: "Farmer not found" });
    res.json({ farmer: toProfile(farmer) });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: getFirstValidationMessage(error) });
    }
    if (error.name === "CastError") {
      return res.status(401).json({ message: "Please log in again" });
    }
    console.error("Update profile error:", error.message);
    res.status(500).json({ message: "Could not update profile" });
  }
};

