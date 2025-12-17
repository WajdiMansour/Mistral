import express from "express"
import authController from '../controllers/auth.controller.js';
import { validateUserFields, authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post('/register', validateUserFields, authController.register);
router.post('/login', validateUserFields, authController.login);
router.get('/me', authenticate, authController.getLoggedUserInfos);

export default router;