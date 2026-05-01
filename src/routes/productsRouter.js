import  express from 'express';
import { productsPageController,productDeletedController,newProductoPageController ,createProductController} from '../controllers/productController.js';
import { guard } from '../middleware/authMiddleware.js';

export const productRouter = express.Router();


productRouter.get('/',productsPageController);
productRouter.get('/new',guard,newProductoPageController);
productRouter.post('/',guard, createProductController);
productRouter.delete('/:id',guard,productDeletedController)