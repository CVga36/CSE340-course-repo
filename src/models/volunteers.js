import db from "./db.js";
// Create the volunteers table
const initializeVolunteerTable = async () => {
    await db.query(`
        CREATE TABLE IF NOT EXISTS public.project_volunteer (
            user_id INTEGER NOT NULL,
            project_id INTEGER NOT NULL,

            PRIMARY KEY (user_id, project_id),

            FOREIGN KEY (user_id)
                REFERENCES public.users(user_id)
                ON DELETE CASCADE,

            FOREIGN KEY (project_id)
                REFERENCES public.project(project_id)
                ON DELETE CASCADE
        );
    `);
};

// Add a user as a volunteer
const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO public.project_volunteer (user_id, project_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING;
    `;

    await db.query(query, [userId, projectId]);
};

// Remove a user from a project
const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM public.project_volunteer
        WHERE user_id = $1 AND project_id = $2;
    `;

    await db.query(query, [userId, projectId]);
};

// Get projects a user is volunteering for
const getVolunteerProjects = async (userId) => {
    const query = `
        SELECT
            p.project_id,
            p.title,
            p.description,
            p.location,
            p.project_date
        FROM public.project AS p
        JOIN public.project_volunteer AS pv
            ON p.project_id = pv.project_id
        WHERE pv.user_id = $1
        ORDER BY p.project_date;
    `;

    const result = await db.query(query, [userId]);

    return result.rows;
};

// Check if a user is already volunteering
const isVolunteer = async (userId, projectId) => {
    const query = `
        SELECT 1
        FROM public.project_volunteer
        WHERE user_id = $1 AND project_id = $2;
    `;

    const result = await db.query(query, [userId, projectId]);

    return result.rows.length > 0;
};

export {
    initializeVolunteerTable,
    addVolunteer,
    removeVolunteer,
    getVolunteerProjects,
    isVolunteer
};


