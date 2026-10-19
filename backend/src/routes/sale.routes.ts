import { Router } from 'express';
import * as controller from '../controllers/sale.controller';
const router = Router();
router.get('/', controller.index);
router.get('/:id', controller.show);
router.post('/', controller.store);
router.delete('/:id', controller.destroy);
export default router;
