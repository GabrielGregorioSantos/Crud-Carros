import { Router } from 'express';
import * as controller from '../controllers/car.controller';

const router = Router();

router.get('/', controller.index);
router.get('/:id', controller.show);
router.post('/', controller.store);
router.put('/:id', controller.update);
router.patch('/:id', controller.patch);
router.delete('/:id', controller.destroy);

export default router;
