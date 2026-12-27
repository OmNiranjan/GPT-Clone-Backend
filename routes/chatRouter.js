import express from 'express'
import authUserMiddleware from '../middlewares/authUserMiddleware';
import { createChat,getRecentChat,getSingleChat,deleteChat} from '../controllers/chatController';

const chatRouter = express.Router();

chatRouter.use(authUserMiddleware); // yha pr niche ke sabhi requsts krne se phle apan ko sabhi me phle authantication check
            //krna prega , so yhi pr check krk do 
            //chatRouter.post("/createChat",authUserMiddleware,createChat);
            //chatRouter.get("/getRecentChat",authUserMiddleware,getRecentChat);
            //chatRouter.get(":chatId",authUserMiddleware,getSingleChat);
            //chatRouter.delete("/chatId",authUserMiddleware,deleteChat);

//getRecentChat:top 20, getSingleChat , cretechat, deletechat

chatRouter.post("/createChat",createChat);
chatRouter.get("/getRecentChat",getRecentChat);
chatRouter.get(":chatId",getSingleChat);
chatRouter.delete("/chatId",deleteChat);

export default chatRouter; 