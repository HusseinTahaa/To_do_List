const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, { __v: 0, password: 0 });
    res.json({ status: "success", data: { users } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", message: "Internal Server Error" });
  }
};

const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ status: "fail", message: "User already exists" });
    }

    if (!password) {
      return res
        .status(400)
        .json({ status: "fail", message: "Password is required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role,
      avatar: req.file?.filename || null,
    });

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    newUser.token = token;

    await newUser.save();

    const { password: _, ...userWithoutPassword } = newUser._doc;

    res.status(201).json({ status: "success", data: userWithoutPassword });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", message: "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ status: "fail", message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ status: "fail", message: "Invalid email or password" });
    }


    // console.log("email:", email);
    // console.log("user from DB:", user);
    // console.log("entered password:", password);
    // console.log("hashed password:", user.password);
    const comparedPassword = await bcrypt.compare(password, user.password);
    // console.log("Password match:", comparedPassword);

    if (!comparedPassword) {
      return res
        .status(400)
        .json({ status: "fail", message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "JWT_SECRET_KEY",
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      status: "success",
      data: { token },
      message: "Login successful",
    });
  } catch (err) {
    console.error("Login Error:", err.message);
    res.status(500).json({ status: "error", message: "Internal Server Error" });
  }
};

module.exports = {
  getAllUsers,
  register,
  login,
};
