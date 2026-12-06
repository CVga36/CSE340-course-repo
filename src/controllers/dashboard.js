import { getAllUsers } from "../models/users.js";

import { getVolunteerProjects } from "../models/volunteers.js";

// Display user dashboard
const showDashboard = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;

        const volunteerProjects = await getVolunteerProjects(userId);

        res.render("dashboard", {
            title: "My Dashboard",
            volunteerProjects
        });

    } catch (error) {
        next(error);
    }
};

// Display registered users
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

export {
    showDashboard,
    showUsers
};