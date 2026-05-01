import e from 'express';
import { loginPageController,loginActionController,LogoutActionController } from '../controllers/authController.js';

const authRouter = e.Router();

authRouter.get('/login',loginPageController);
authRouter.post('/login',loginActionController);
authRouter.get('/logout',LogoutActionController);


export default authRouter