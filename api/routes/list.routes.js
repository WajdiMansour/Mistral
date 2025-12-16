import express from 'express';
import listController from '../controllers/list.controller.js';
import { validateListCreation, validateListUpdate } from '../middlewares/list.middleware.js';
import { validateId } from '../middlewares/common.middleware.js';

const router = express.Router();

router.get('/', listController.getAll);
router.get('/:id', validateId, listController.getById);
router.post('/', validateListCreation, listController.create);
router.patch('/:id', validateId, validateListUpdate, listController.update);
router.delete('/:id', validateId, listController.deleteById);

export default router;