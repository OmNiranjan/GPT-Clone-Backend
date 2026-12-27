import express from 'express'
import connectDb from './configue/database';
import dotenv from dotenv;
import userRouter from './routes/userRouter';
import messageRouter from './routes/messageRouter';
import cookieParser from 'cookie-parser';
import chatRouter from './routes/chatRouter';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());


app.use("/user",userRouter);// iss chiz se apna initial values of url matach 
                         //hoga...like agar uss url/api me /user hoga to wo userRouter ko call krega 
                        // or fir aage check hoga ki kya userRouter me jo bhi ("/xyz") likha hai kya wo match hoga..i mean like /user/profile
                        // simply ye phla part of url check krega or fir agar match hua to usko or aage bhejea 
                        // more simply....jo api ek jaisi hai,unko mai ek jagah rakhna chah rha hu
app.use("/msg",messageRouter);
app.use("/chat",chatRouter);



const startServer = async ()=>{
    try{
        await connectDb();//database se connect kr rhe hai
        app.listen(process.env.port,()=>{
       console.log("I am listenig at port 3000 ${process.env.port}")
       })
    }
    catch(err){
        console.log(err);
    }
}
startServer();//yha se apna backend ka code execute hona suru ho jayega..or fir iss fxn ke andar sbse phle 
             // database se connect hoga fir aage ka kaam hoga