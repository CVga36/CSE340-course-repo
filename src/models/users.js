import db from "./db.js";

// Create the users table without changing existing service-project data.
const initializeUsersTable = async () => {
    await db.query(`
        CREATE TABLE IF NOT EXISTS public.users (
            user_id SERIAL PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            role VARCHAR(20) NOT NULL DEFAULT 'user',
            CONSTRAINT users_role_check CHECK (role IN ('user', 'admin'))
        )
    `);
};

// Return public user fields only (never expose the password hash).
const getAllUsers = async () => {
    const result = await db.query(
        "SELECT user_id, name, email, role FROM public.users ORDER BY name"
    );
    return result.rows;
};

const getUserById = async (id) => {
    const result = await db.query(
        "SELECT user_id, name, email, role FROM public.users WHERE user_id = $1",
        [id]
    );
    return result.rows[0] || null;
};

// Used for checking credentials during login.
const getUserByEmail = async (email) => {
    const result = await db.query(
        "SELECT user_id, name, email, password_hash, role FROM public.users WHERE email = LOWER($1)",
        [email]
    );
    return result.rows[0] || null;
};

// New registrations always start with the regular user role.
const createUser = async ({ name, email, passwordHash }) => {
    const result = await db.query(
        `INSERT INTO public.users (name, email, password_hash, role)
         VALUES ($1, LOWER($2), $3, 'user')
         RETURNING user_id, name, email, role`,
        [name, email, passwordHash]
    );
    return result.rows[0];
};

export {
    initializeUsersTable,
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser
};
