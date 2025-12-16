import express from "express";
import cardController from '../controllers/card.controller.js';
import { validateCardCreation, validateCardUpdate } from '../middlewares/card.middleware.js';
import { validateId } from '../middlewares/common.middleware.js';

const router = express.Router();

router.get('/', cardController.getAll);
router.get('/:id', validateId, cardController.getById);
router.post('/', validateCardCreation, cardController.create);
router.patch('/:id', validateId, validateCardUpdate, cardController.update);
router.delete('/:id', validateId, cardController.deleteById);

export default router;
