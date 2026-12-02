import db from './db.js';

// Sign a user up to volunteer for a project (does nothing if already signed up)
const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO public.project_volunteer (user_id, project_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING;
    `;

    await db.query(query, [userId, projectId]);
};

// Remove a user from a project's volunteers
const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM public.project_volunteer
        WHERE user_id = $1
          AND project_id = $2;
    `;

    await db.query(query, [userId, projectId]);
};

// Check whether a user has volunteered for a project
const isVolunteer = async (userId, projectId) => {
    const query = `
        SELECT EXISTS (
            SELECT 1
            FROM public.project_volunteer
            WHERE user_id = $1
              AND project_id = $2
        ) AS volunteering;
    `;

    const result = await db.query(query, [userId, projectId]);

    return result.rows[0].volunteering;
};

// Get all projects a user has volunteered for
const getVolunteerProjectsByUserId = async (userId) => {
    const query = `
        SELECT
            sp.project_id,
            sp.title,
            sp.location,
            sp.project_date,
            o.organization_id,
            o.name AS organization_name
        FROM public.project_volunteer pv
        JOIN public.service_project sp
            ON pv.project_id = sp.project_id
        JOIN public.organization o
            ON sp.organization_id = o.organization_id
        WHERE pv.user_id = $1
        ORDER BY sp.project_date;
    `;

    const result = await db.query(query, [userId]);

    return result.rows;
};

export {
    addVolunteer,
    removeVolunteer,
    isVolunteer,
    getVolunteerProjectsByUserId
};