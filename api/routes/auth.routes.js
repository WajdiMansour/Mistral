import express from "express"
import authController from '../controllers/auth.controller.js';
import { validateUserFields } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post('/register', validateUserFields, authController.register);

export default router;