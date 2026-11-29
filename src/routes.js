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

import { showDashboard, showUsers } from "./controllers/dashboard.js";
import { requireLogin, requireRole } from "./middleware/auth.js";

const router = Router();

// Home
router.get("/", showHomePage);

// Authentication and authorization (W05)
router.get("/register", showRegister);
router.post("/register", registerValidation, registerUser);
router.get("/login", showLogin);
router.post("/login", loginValidation, loginUser);
router.post("/logout", requireLogin, logoutUser);
router.get("/dashboard", requireLogin, showDashboard);
router.get("/users", requireLogin, requireRole("admin"), showUsers);

// Organizations
router.get("/organizations", showOrganizations);
router.get("/organization/:id", showOrganizationDetails);

// Create organization
router.get("/new-organization", showNewOrganization);
router.post("/new-organization", organizationValidation, addOrganization);

// Edit organization form
router.get("/edit-organization/:id", showEditOrganizationForm);
router.post(
    "/edit-organization/:id",
    organizationValidation,
    saveOrganizationChanges
);

// Assign categories to a project
router.get("/project/:id/categories", showProjectCategories);
router.post("/project/:id/categories", saveProjectCategories);

// Projects
router.get("/projects", showProjects);
router.get("/project/:id", showProjectDetails);

// Create new project
router.get("/new-project", showNewProject);
router.post("/new-project", projectValidation, addProject);

// Edit project
router.get("/edit-project/:id", showEditProjectForm);

router.post(
    "/edit-project/:id",
    projectValidation,
    saveProjectChanges
);

// Categories
router.get("/categories", showCategories);
router.get("/category/:id", showCategoryDetails);

// Create category
router.get("/new-category", showNewCategory);
router.post("/new-category", categoryValidation, addCategory);

// Edit category
router.get("/edit-category/:id", showEditCategory);
router.post(
    "/edit-category/:id",
    categoryValidation,
    saveCategoryChanges
);

// Handle unknown routes
router.use(showNotFound);

export default router;