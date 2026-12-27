import express from 'express'
import { login,logout,signup,profile } from '../controllers/userController';
import authUserMiddleware from '../middlewares/authUserMiddleware.js';

const userRouter=express.Router();

userRouter.post("/login",login);        // suppose phle yha pr login ke jagah (req,res)={} rhta tha....jo kiek fxn hee hai ... abb whi fxn apan alag sse define kr rhe hai taki clean coded lagae apna
userRouter.post("/logout",logout);
userRouter.post("/signin",signin);
userRouter.get("/profile",authUserMiddleware,profile);// matlab profile fxn chalane se phle authUserMiddleware
                        // pr jana..means apan profile dikhane se phle verify krenge user ko
                       // ye aaisa he to hai("/profile",(req,res,next){},profile)...middleware wala format

export default userRouter;