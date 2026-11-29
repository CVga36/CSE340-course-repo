import { getAllUsers } from "../models/users.js";

const showDashboard = (req, res) => {
    res.render("dashboard", { title: "My Dashboard" });
};

const showUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();
        res.render("users", {
            title: "Registered Users",
            users
        });
    } catch (error) {
        next(error);
    }
};

export { showDashboard, showUsers };
