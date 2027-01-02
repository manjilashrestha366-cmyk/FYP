const NAME_REGEX = /^[\p{L}\p{M}\s.'-]+$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^9[6-9]\d{8}$/;
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,128}$/;

export const validateName = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Full name is required";
  const trimmed = value.trim();
  if (trimmed.length < 2) return "Name must be at least 2 characters";
  if (trimmed.length > 100) return "Name must be 100 characters or fewer";
  if (!NAME_REGEX.test(trimmed)) {
    return "Name can only contain letters, spaces, dots, hyphens, and apostrophes";
  }
  return "";
};

export const validateEmail = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Email address is required";
  const trimmed = value.trim().toLowerCase();
  if (trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address";
  }
  return "";
};

export const validatePhone = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Phone number is required";
  if (!PHONE_REGEX.test(value.trim())) {
    return "Enter a valid 10-digit mobile number (e.g. 98XXXXXXXX)";
  }
  return "";
};

export const validatePassword = (value) => {
  if (typeof value !== "string" || !value.trim()) return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  if (value.length > 128) return "Password must be 128 characters or fewer";
  if (!PASSWORD_REGEX.test(value)) {
    return "Password must include at least one letter and one number";
  }
  return "";
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (typeof confirmPassword !== "string" || !confirmPassword) {
    return "Please confirm your password";
  }
  if (password !== confirmPassword) return "Passwords do not match";
  return "";
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (typeof password !== "string" || !password.trim()) {
    errors.password = "Password is required";
  }
  return errors;
};

export const validateRegisterForm = ({ name, email, phone, password, confirmPassword }) => {
  const errors = {};
  const nameError = validateName(name);
  const emailError = validateEmail(email);
  const phoneError = validatePhone(phone);
  const passwordError = validatePassword(password);
  const confirmError = validateConfirmPassword(password, confirmPassword);

  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (phoneError) errors.phone = phoneError;
  if (passwordError) errors.password = passwordError;
  if (confirmError) errors.confirmPassword = confirmError;
  return errors;
};

export const validateProfileForm = ({ name, phone }) => {
  const errors = {};
  const nameError = validateName(name);
  const phoneError = validatePhone(phone);
  if (nameError) errors.name = nameError;
  if (phoneError) errors.phone = phoneError;
  return errors;
};

export const validateFarmForm = ({ name, location, area }) => {
  const errors = {};
  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedLocation = typeof location === "string" ? location.trim() : "";
  const trimmedArea = typeof area === "string" ? area.trim() : "";

  if (!trimmedName) errors.name = "Farm name is required";
  else if (trimmedName.length < 2) errors.name = "Farm name must be at least 2 characters";
  else if (trimmedName.length > 100) errors.name = "Farm name must be 100 characters or fewer";

  if (!trimmedLocation) errors.location = "Location is required";
  else if (trimmedLocation.length < 2) errors.location = "Location must be at least 2 characters";
  else if (trimmedLocation.length > 100) errors.location = "Location must be 100 characters or fewer";

  const parsedArea = Number(trimmedArea);
  if (!trimmedArea) errors.area = "Area is required";
  else if (!Number.isFinite(parsedArea) || parsedArea <= 0) {
    errors.area = "Enter a valid area greater than 0";
  } else if (parsedArea > 10000) {
    errors.area = "Area must be 10,000 hectares or less";
  }

  return errors;
};

