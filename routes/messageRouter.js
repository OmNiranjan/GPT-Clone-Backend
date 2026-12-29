import express from 'express'
import authUserMiddleware from '../middlewares/authUserMiddleware';
import { getMessage,sendMessage } from '../controllers/messageController';
const messageRouter =express.Router();

messageRouter.use(authUserMiddleware); 

//get message , send message

messageRouter.get("/:chatId",getMessage);
messageRouter.post("/:chatId",sendMessage);

export default messageRouter;