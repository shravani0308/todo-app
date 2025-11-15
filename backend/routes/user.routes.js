import express from 'express';
import {register,login, Logout } from '../controller/user.controller.js';
const router =express.Router();

router.post("/signup",register);
router.post("/login",login);
router.get("/logout",Logout);

export default router;