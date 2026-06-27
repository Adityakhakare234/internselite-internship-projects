// Simple manual validation middleware (no extra library needed)

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.trim() === "") errors.push("Name is required");
  if (!email || email.trim() === "") errors.push("Email is required");
  if (!password || password.length < 6)
    errors.push("Password must be at least 6 characters");

  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(", ") });
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || email.trim() === "") errors.push("Email is required");
  if (!password || password.trim() === "") errors.push("Password is required");

  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(", ") });
  }
  next();
};

const validateTask = (req, res, next) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Task title is required" });
  }
  next();
};

module.exports = { validateRegister, validateLogin, validateTask };
