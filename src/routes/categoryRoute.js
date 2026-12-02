import express from 'express';

import { requireLogin, requireRole } from '../middleware/auth.js';

import {
    categoryValidation,
    buildCategoriesPage,
    buildCategoryPage,
    buildNewCategoryPage,
    processNewCategory,
    buildEditCategoryPage,
    processEditCategory
} from '../controllers/categoryController.js';

const router = express.Router();

// Display all categories
router.get('/', buildCategoriesPage);

// Display one category
router.get('/:id', buildCategoryPage);

// Create and edit routes (admin only), mounted at the site root in server.js
const categoryFormRouter = express.Router();

// Create a new category
categoryFormRouter.get('/new-category', requireLogin, requireRole('admin'), buildNewCategoryPage);
categoryFormRouter.post('/new-category', requireLogin, requireRole('admin'), categoryValidation, processNewCategory);

// Edit an existing category
categoryFormRouter.get('/edit-category/:id', requireLogin, requireRole('admin'), buildEditCategoryPage);
categoryFormRouter.post('/edit-category/:id', requireLogin, requireRole('admin'), categoryValidation, processEditCategory);

export default router;
export { categoryFormRouter };