import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) return res.json({ message: "Admin Not Found" });

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.json({ message: "Wrong Password" });

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);

  res.json({ message: "Login success", token });
};
