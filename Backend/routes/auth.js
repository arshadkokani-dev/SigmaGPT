import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/signup", async (req,res) => {
    try {
    const {name, email, password} = req.body;
    const existingUser = await User.findOne({ email });
    if(existingUser) {
        return res.status(409).json({error: "User already exists"});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.status(201).json({message: "User created successfully", token});
    } catch(err) {
        console.log(err);
        return res.status(500).json({error: "Failed to create user"});
    }
});
router.post("/login", async (req,res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({ email });
        if(!user) {
            return res.status(401).json({error: "Invalid email or password"});
        }
        const ismatch = await bcrypt.compare(password, user.password);
        if(!ismatch) {
            return res.status(401).json({error: "Invalid email or password"});
        }   
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.status(200).json({message: "Login successful", token});

    } catch(err) {
        console.log(err);
        return res.status(500).json({error: "Failed to login"});
    }
});

export default router;