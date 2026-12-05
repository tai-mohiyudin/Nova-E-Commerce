import { User } from "../model/AuthSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                status: false,
                message: "Please fill all fields"
            });
        }

        const existuser = await User.findOne({ email });

        if (existuser) {
            return res.status(400).json({
                status: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const userCreate = await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            status: true,
            message: "User Created",
            data: {
                id: userCreate._id,
                name: userCreate.name,
                email: userCreate.email,
                role: userCreate.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: `Error In Create User: ${error.message}`
        });
    }
};

// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: false,
                message: "Please fill all fields"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                status: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                status: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role || "user"
            },
            process.env.SECRET_KEY,
            { expiresIn: "10d" }
        );

        return res.status(200).json({
            status: true,
            message: "Login Successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role || "user"
            }
        });

    } catch (error) {
        console.error("Login Error:", error.message);

        return res.status(500).json({
            status: false,
            message: "Server error during login"
        });
    }
};
