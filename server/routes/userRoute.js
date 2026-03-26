import express from 'express';
import { register, login, isAuth, logout } from '../controllers/userControllers.js';
import authUser from '../middlewares/authUsers.js';

const userRouter = express.Router();

userRouter.post('/register', register);
userRouter.post('/login', login);
userRouter.get('/is-auth', authUser, isAuth);
userRouter.get('/logout', authUser, logout);

export default userRouter;