import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import PendingUser from "../models/PendingUser.js";
import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/util.js";

export const signup = async (req: Request, res: Response) => {
  const { fullName, password, adharPic } = req.body;
  const email = req.body.email?.trim().toLowerCase();

  try {
    if (!fullName || !email || !password || !adharPic) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // email must not be in pending list or in real users
    const [pendingUser, existingUser] = await Promise.all([
      PendingUser.findOne({ email }),
      User.findOne({ email }),
    ]);
    if (pendingUser || existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // upload the ID image (not publicly accessible)
    const uploadResponse = await cloudinary.uploader.upload(adharPic, {
      type: "authenticated",
    });

    const hashedPassword = await bcrypt.hash(password, 10);

    const savedPendingUser = await new PendingUser({
      fullName,
      email,
      password: hashedPassword,
      adharPic: uploadResponse.secure_url,
    }).save();

    // no token here, a pending user is not logged in
    res.status(201).json({
      _id: savedPendingUser._id,
      fullName: savedPendingUser.fullName,
      email: savedPendingUser.email,
      message: "Signup submitted, awaiting admin approval",
    });

    // todo: send a notification email to admin
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    console.log("Error in signup controller:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  const { password } = req.body;
  const email = req.body.email?.trim().toLowerCase();

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });

    // not a real user, maybe still waiting for approval
    if (!user) {
      const pendingUser = await PendingUser.findOne({ email });
      if (pendingUser) {
        const isPendingPasswordCorrect = await bcrypt.compare(password, pendingUser.password);
        if (isPendingPasswordCorrect) {
          return res.status(403).json({ message: "Your account is awaiting admin approval" });
        }
      }
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    generateToken(user._id.toString(), res);

    res.status(200).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.log("Error in login controller:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = (_req: Request, res: Response) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.status(200).json({ message: "Logged out successfully" });
};

// frontend calls this on page refresh to know who is logged in
export const checkAuth = (req: Request, res: Response) => {
  res.status(200).json(req.user);
};