import express from 'express';
import { createRole, getRoles, getRoleById, updateRole, deleteRole } from '../controllers/roleController.js';
import { isAuthenticated, isAdmin } from "../middleware/isAuthenticated.js";

const router = express.Router();

router.post('/create', isAuthenticated, isAdmin, createRole);
router.get('/all', isAuthenticated, isAdmin, getRoles);
router.get('/:id', isAuthenticated, isAdmin, getRoleById);
router.put('/update/:id', isAuthenticated, isAdmin, updateRole);
router.delete('/delete/:id', isAuthenticated, isAdmin, deleteRole);

export default router;
