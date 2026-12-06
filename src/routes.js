import { showNotFound } from "./controllers/errors.js";
import { Router } from "express";

import { showHomePage } from "./controllers/index.js";

import {
    showOrganizations,
    showOrganizationDetails,
    showNewOrganization,
    addOrganization,
    organizationValidation,
    showEditOrganizationForm,
    saveOrganizationChanges
} from "./controllers/organizations.js";

import {
    showProjects,
    showProjectDetails,
    showNewProject,
    addProject,
    projectValidation,
    showEditProjectForm,
    saveProjectChanges
} from "./controllers/projects.js";

import {
    showCategories,
    showCategoryDetails,
    showProjectCategories,
    saveProjectCategories,
    categoryValidation,
    showNewCategory,
    addCategory,
    showEditCategory,
    saveCategoryChanges
} from "./controllers/categories.js";

import {
    registerValidation,
    loginValidation,
    showRegister,
    registerUser,
    showLogin,
    loginUser,
    logoutUser
} from "./controllers/auth.js";

import {
    showDashboard,
    showUsers
} from "./controllers/dashboard.js";

import {
    requireLogin,
    requireRole
} from "./middleware/auth.js";

import {
    joinProject,
    leaveProject
} from "./controllers/volunteers.js";

const router = Router();

// Home
router.get("/", showHomePage);

// Authentication
router.get("/register", showRegister);
router.post("/register", registerValidation, registerUser);

router.get("/login", showLogin);
router.post("/login", loginValidation, loginUser);

router.post("/logout", requireLogin, logoutUser);

// Dashboard
router.get("/dashboard", requireLogin, showDashboard);

// Volunteer for a project
router.post(
    "/project/:id/volunteer",
    requireLogin,
    joinProject
);

// Leave a project
router.post(
    "/project/:id/leave",
    requireLogin,
    leaveProject
);

// Admin users page
router.get(
    "/users",
    requireLogin,
    requireRole("admin"),
    showUsers
);

// Organizations
router.get("/organizations", showOrganizations);
router.get("/organization/:id", showOrganizationDetails);

// Create organization
router.get(
    "/new-organization",
    requireLogin,
    requireRole("admin"),
    showNewOrganization
);

router.post(
    "/new-organization",
    requireLogin,
    requireRole("admin"),
    organizationValidation,
    addOrganization
);

// Edit organization
router.get(
    "/edit-organization/:id",
    requireLogin,
    requireRole("admin"),
    showEditOrganizationForm
);

router.post(
    "/edit-organization/:id",
    requireLogin,
    requireRole("admin"),
    organizationValidation,
    saveOrganizationChanges
);

// Projects
router.get("/projects", showProjects);
router.get("/project/:id", showProjectDetails);

// Create project
router.get(
    "/new-project",
    requireLogin,
    requireRole("admin"),
    showNewProject
);

router.post(
    "/new-project",
    requireLogin,
    requireRole("admin"),
    projectValidation,
    addProject
);

// Edit project
router.get(
    "/edit-project/:id",
    requireLogin,
    requireRole("admin"),
    showEditProjectForm
);

router.post(
    "/edit-project/:id",
    requireLogin,
    requireRole("admin"),
    projectValidation,
    saveProjectChanges
);

// Assign categories to a project
router.get(
    "/project/:id/categories",
    requireLogin,
    requireRole("admin"),
    showProjectCategories
);

router.post(
    "/project/:id/categories",
    requireLogin,
    requireRole("admin"),
    saveProjectCategories
);

// Categories
router.get("/categories", showCategories);
router.get("/category/:id", showCategoryDetails);

// Create category
router.get(
    "/new-category",
    requireLogin,
    requireRole("admin"),
    showNewCategory
);

router.post(
    "/new-category",
    requireLogin,
    requireRole("admin"),
    categoryValidation,
    addCategory
);

// Edit category
router.get(
    "/edit-category/:id",
    requireLogin,
    requireRole("admin"),
    showEditCategory
);

router.post(
    "/edit-category/:id",
    requireLogin,
    requireRole("admin"),
    categoryValidation,
    saveCategoryChanges
);

// Handle unknown routes
router.use(showNotFound);

export default router;