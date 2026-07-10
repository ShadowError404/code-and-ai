const User = require("../models/User");
const bcrypt = require("bcrypt");
const validator = require("validator");

const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-])[A-Za-z\d@$!%*?&.#_-]{8,}$/;

exports.register = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            confirmPassword
        } = req.body;

        // Check required fields

        if (
            !name ||
            !email ||
            !password ||
            !confirmPassword
        ) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }

        // Normalize email

        const normalizedEmail = email
            .trim()
            .toLowerCase();

        // Validate name

        if (name.trim().length < 2) {

            return res.status(400).json({
                message: "Name must be at least 2 characters long"
            });

        }

        // Validate email

        if (!validator.isEmail(normalizedEmail)) {

            return res.status(400).json({
                message: "Invalid email"
            });

        }

        // Validate password strength

        if (!passwordRegex.test(password)) {

            return res.status(400).json({
                message:
                    "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character"
            });

        }

        // Check password confirmation

        if (password !== confirmPassword) {

            return res.status(400).json({
                message: "Passwords do not match"
            });

        }

        // Check existing user

        const existingUser = await User.findByEmail(normalizedEmail);

        if (existingUser.length > 0) {

            return res.status(400).json({
                message: "Email already exists"
            });

        }

        // Hash password

        const hash = await bcrypt.hash(password, 10);

        // Create user object

        const newUser = {

            name: name.trim(),

            email: normalizedEmail,

            password: hash,

            role: "user"

        };

        // Save user

        const result = await User.create(newUser);

        // Success response

        res.status(201).json({

            message: "User created successfully",

            userId: result.insertId

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: "Internal server error"

        });

    }

};