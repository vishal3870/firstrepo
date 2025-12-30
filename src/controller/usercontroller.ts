import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../config/db";
import { generateToken } from "../utils/jwt";

export const registerUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  // 1. check user exists
  const userExists = await User.findOne({ email });
  if (userExists)
    return res.status(400).json({ message: "User already exists" });

  // 2. hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // 3. save user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(201).json({
    message: "User registered successfully",
    userId: user._id,
  });
};



export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // 1. check user
  const user = await User.findOne({ email });
  if (!user)
    return res.status(400).json({ message: "Invalid credentials" });

  // 2. compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch)
    return res.status(400).json({ message: "Invalid credentials" });

  // 3. generate token
  const token = generateToken(user._id.toString());

  res.json({
    message: "Login successful",
    token,
  });
};
