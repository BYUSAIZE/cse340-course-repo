import { getProjectById } from '../models/projects.js';
import { addVolunteer, removeVolunteer } from '../models/volunteers.js';

// Where to send the user after the action: the dashboard or the project page.
// Only these two fixed destinations are allowed, never a value from the form.
const getRedirectPath = (returnTo, projectId) => {
    return returnTo === 'dashboard' ? '/dashboard' : `/project/${projectId}`;
};

// Look up the project from the URL, or return null if it doesn't exist
const findProject = async (idParam) => {
    const projectId = Number(idParam);

    if (!Number.isInteger(projectId) || projectId <= 0) {
        return null;
    }

    return (await getProjectById(projectId)) || null;
};

// Sign the logged-in user up to volunteer for a project
const processVolunteer = async (req, res, next) => {
    try {
        const project = await findProject(req.params.id);

        if (!project) {
            const error = new Error('Project not found');
            error.status = 404;
            return next(error);
        }

        await addVolunteer(req.session.user.user_id, project.project_id);

        req.session.flash = {
            type: 'success',
            message: `You are now volunteering for ${project.title}.`
        };
        res.redirect(getRedirectPath(req.body.returnTo, project.project_id));
    } catch (error) {
        next(error);
    }
};

// Remove the logged-in user from a project's volunteers
const processRemoveVolunteer = async (req, res, next) => {
    try {
        const project = await findProject(req.params.id);

        if (!project) {
            const error = new Error('Project not found');
            error.status = 404;
            return next(error);
        }

        await removeVolunteer(req.session.user.user_id, project.project_id);

        req.session.flash = {
            type: 'success',
            message: `You are no longer volunteering for ${project.title}.`
        };
        res.redirect(getRedirectPath(req.body.returnTo, project.project_id));
    } catch (error) {
        next(error);
    }
};

export { processVolunteer, processRemoveVolunteer };