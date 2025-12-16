import express from "express";
import tagController from '../controllers/tag.controller.js';
import { validateTagCreation, validateTagUpdate } from '../middlewares/tag.middleware.js';
import { validateId } from '../middlewares/common.middleware.js';

const router = express.Router();

router.get('/', tagController.getAll);
router.get('/:id', validateId, tagController.getById);
router.post('/', validateTagCreation, tagController.create);
router.patch('/:id', validateId, validateTagUpdate, tagController.update);
router.delete('/:id', validateId, tagController.deleteById);
router.get('/:id/cards', validateId, tagController.getCardsByTagId);

export default router;