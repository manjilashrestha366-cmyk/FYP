const mongoose = require("mongoose");

const NAME_REGEX = /^[\p{L}\p{M}\s.'-]+$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^9[6-9]\d{8}$/;
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,128}$/;

const validateName = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Full name is required";
  const trimmed = value.trim();
  if (trimmed.length < 2) return "Name must be at least 2 characters";
  if (trimmed.length > 100) return "Name must be 100 characters or fewer";
  if (!NAME_REGEX.test(trimmed)) {
    return "Name can only contain letters, spaces, dots, hyphens, and apostrophes";
  }
  return null;
};

const validateEmail = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Email address is required";
  const trimmed = value.trim().toLowerCase();
  if (trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address";
  }
  return null;
};

const validatePhone = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Phone number is required";
  if (!PHONE_REGEX.test(value.trim())) {
    return "Enter a valid 10-digit mobile number (e.g. 98XXXXXXXX)";
  }
  return null;
};

const validatePassword = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  if (value.length > 128) return "Password must be 128 characters or fewer";
  if (!PASSWORD_REGEX.test(value)) {
    return "Password must include at least one letter and one number";
  }
  return null;
};

const farmerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name must be 100 characters or fewer"],
      match: [NAME_REGEX, "Name can only contain letters, spaces, dots, hyphens, and apostrophes"],
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, "Please enter a valid email address"],
      match: [EMAIL_REGEX, "Please enter a valid email address"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [PHONE_REGEX, "Enter a valid 10-digit mobile number (e.g. 98XXXXXXXX)"],
    },
    passwordHash: {
      type: String,
      required: [true, "Password is required"],
    },
    language: {
      type: String,
      enum: ["en", "ne"],
      default: "en",
    },
  },
  { timestamps: true }
);

const Farmer = mongoose.model("Farmer", farmerSchema);
Farmer.validators = { validateName, validateEmail, validatePhone, validatePassword };

module.exports = Farmer;

