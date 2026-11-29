// Route guards: first check login, then check the required role.
const requireLogin = (req, res, next) => {
    if (req.session?.user) {
        return next();
    }

    req.flash("error", "Please log in to view that page.");
    return res.redirect("/login");
};

const requireRole = (role) => (req, res, next) => {
    if (req.session?.user?.role === role) {
        return next();
    }

    req.flash("error", "You do not have permission to access that page.");
    return res.redirect("/dashboard");
};

export { requireLogin, requireRole };
