import express from 'express';
import {allUser, register, login, logout, verify, forgotPassword, reVerify, verifyOTP, changePassword, getUserById, updateUser, adminCreateUser } from '../controllers/userController.js';
import { isAuthenticated, isAdmin } from "../middleware/isAuthenticated.js";
import { singleUpload } from '../middleware/multer.js';

const router = express.Router();

router.post('/register', register);
router.post('/verify', verify);
router.post('/reverify', reVerify);
router.post('/login', login);
router.post('/logout', isAuthenticated, logout);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp/:email', verifyOTP);
router.post('/change-password/:email', changePassword);
router.get('/all-user',isAuthenticated, isAdmin, allUser);
router.get('/get-user/:userId', getUserById);
router.put('/update/:id',isAuthenticated, singleUpload,updateUser)
router.post('/admin-create', isAuthenticated, isAdmin, adminCreateUser);



export default router;