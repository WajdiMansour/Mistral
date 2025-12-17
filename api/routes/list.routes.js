import express from 'express';
import listController from '../controllers/list.controller.js';
import { validateListCreation, validateListUpdate } from '../middlewares/list.middleware.js';
import { validateId } from '../middlewares/common.middleware.js';
import { isAllowed } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', listController.getAll);
router.get('/:id', validateId, listController.getById);

// Ici, quand on appelle cette route :
// Avant toute chose, on verifie si la personne est connectée (voir app.js app.use(authenticate))
// Ensuite, on appelle isAllowed("admin") pour vérifier le role de la personne connectée
// Si tout est bon, on valide les champs pour la création de la liste avec validateListCreation
// et enfin, on appelle le controller qui fera la création en DB
router.post('/', isAllowed("admin"), validateListCreation, listController.create);
router.patch('/:id', validateId, validateListUpdate, listController.update);
router.delete('/:id', validateId, listController.deleteById);

export default router;