import { body, validationResult } from "express-validator";
import { createUser, getUserByEmail } from "../models/users.js";
import { hashPassword, verifyPassword } from "../utils/passwords.js";

const registerValidation = [
    body("name").trim().isLength({ min: 2, max: 150 })
        .withMessage("Name must be between 2 and 150 characters."),
    body("email").trim().isEmail().withMessage("Enter a valid email address.")
        .normalizeEmail(),
    body("password").isLength({ min: 6, max: 72 })
        .withMessage("Password must be between 6 and 72 characters."),
    body("confirmPassword").custom((value, { req }) => value === req.body.password)
        .withMessage("Passwords must match.")
];

const loginValidation = [
    body("email").trim().isEmail().withMessage("Enter a valid email address.")
        .normalizeEmail(),
    body("password").notEmpty().withMessage("Password is required.")
];

// Create a new session ID after login to help prevent session fixation.
const startUserSession = (req, user) => new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
        if (error) return reject(error);

        req.session.user = {
            user_id: user.user_id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        req.session.save((saveError) => saveError ? reject(saveError) : resolve());
    });
});

const showRegister = (req, res) => {
    if (req.session?.user) return res.redirect("/dashboard");
    return res.render("register", {
        title: "Create Account",
        errors: [],
        formData: {}
    });
};

const registerUser = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("register", {
                title: "Create Account",
                errors: errors.array(),
                formData: { name: req.body.name, email: req.body.email }
            });
        }

        const passwordHash = await hashPassword(req.body.password);
        const user = await createUser({
            name: req.body.name,
            email: req.body.email,
            passwordHash
        });

        await startUserSession(req, user);
        req.flash("success", "Your account was created successfully.");
        return res.redirect(303, "/dashboard");
    } catch (error) {
        if (error.code === "23505") {
            return res.status(400).render("register", {
                title: "Create Account",
                errors: [{ msg: "That email address is already registered." }],
                formData: { name: req.body.name, email: req.body.email }
            });
        }
        return next(error);
    }
};

const showLogin = (req, res) => {
    if (req.session?.user) return res.redirect("/dashboard");
    return res.render("login", {
        title: "Log In",
        errors: [],
        formData: {}
    });
};

const loginUser = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("login", {
                title: "Log In",
                errors: errors.array(),
                formData: { email: req.body.email }
            });
        }

        const user = await getUserByEmail(req.body.email);
        if (!user || !(await verifyPassword(req.body.password, user.password_hash))) {
            return res.status(401).render("login", {
                title: "Log In",
                errors: [{ msg: "Invalid email or password." }],
                formData: { email: req.body.email }
            });
        }

        await startUserSession(req, user);
        req.flash("success", "You are now logged in.");
        return res.redirect(303, "/dashboard");
    } catch (error) {
        return next(error);
    }
};

const logoutUser = (req, res, next) => {
    req.session.destroy((error) => {
        if (error) return next(error);
        res.clearCookie("connect.sid", { path: "/" });
        return res.redirect(303, "/");
    });
};

export {
    registerValidation,
    loginValidation,
    showRegister,
    registerUser,
    showLogin,
    loginUser,
    logoutUser
};
