import express from 'express';

import { requireLogin } from '../middleware/auth.js';

import {
    processVolunteer,
    processRemoveVolunteer
} from '../controllers/volunteerController.js';

const router = express.Router();

// Volunteer for a project (logged-in users only)
router.post('/:id/volunteer', requireLogin, processVolunteer);

// Remove yourself as a volunteer from a project (logged-in users only)
router.post('/:id/unvolunteer', requireLogin, processRemoveVolunteer);

export default router;