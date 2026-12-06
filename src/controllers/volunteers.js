import {
    addVolunteer,
    removeVolunteer
} from "../models/volunteers.js";

import { getProjectById } from "../models/projects.js";

// Sign up for a service project
const joinProject = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;
        const projectId = Number(req.params.id);

        if (!Number.isInteger(projectId) || projectId < 1) {
            return res.status(404).render("errors/404", {
                title: "Page Not Found"
            });
        }

        const project = await getProjectById(projectId);

        if (!project) {
            return res.status(404).render("errors/404", {
                title: "Page Not Found"
            });
        }

        await addVolunteer(userId, projectId);

        req.flash("success", "You are now volunteering for this project.");

        res.redirect(303, `/project/${projectId}`);

    } catch (error) {
        next(error);
    }
};

// Remove a volunteer from a project
const leaveProject = async (req, res, next) => {
    try {
        const userId = req.session.user.user_id;
        const projectId = Number(req.params.id);

        if (!Number.isInteger(projectId) || projectId < 1) {
            return res.status(404).render("errors/404", {
                title: "Page Not Found"
            });
        }

        await removeVolunteer(userId, projectId);

        req.flash("success", "You are no longer volunteering for this project.");

        const redirectPath = req.body.from === "dashboard"
    ? "/dashboard"
    : `/project/${projectId}`;

res.redirect(303, redirectPath);

    } catch (error) {
        next(error);
    }
};

export {
    joinProject,
    leaveProject
};