import Chat from "../model/chatSchema";
import Message from "../model/messageSchema";
export const getMessage=async(req,res)=>{// kisi corresponding chatid ke sare message meko dedo
    try{
        const { chatId } = req.params;

    const chat = await Chat.findOne({
      _id: chatId,
      userId: req.user._id
    });

    if (!chat) {
      return res.status(404).json({
        message: "Chat not found"
      });
    }
    const messages = await Message.find({
      chatId: chatId
    }).sort({ createdAt: 1 });

    res.status(200).json({
        message:"your all m essages are here",
        msg:messages
    })

    }
    catch(err){
             console.log(err);
        res.status(500).json({
            message:"Internal server Error"
        })
    } 
}

export const sendMessage = async(req,res)=>{
 try{
          const { chatId } = req.params;
    const { content } = req.body;

    if (!content || content.trim() === "") {
      return res.status(400).json({
        message: "Message content is required"
      });
    }

    const chat = await Chat.findOne({
      _id: chatId,
      userId: req.user._id
    });

    if (!chat) {
      return res.status(404).json({
        message: "Chat not found"
      });
    }

    const userMessage = await Message.create({
        chatId: chat._id,
        userId: req.user._id,
        role: "user",
        content: content.trim()
    });
// ab ai ko bhejna hai ye user ka msg
   const dummyreply = "changa se , apna batao";

   const assMessage = await Message.create({
        chatId: chat._id,
        userId: req.user._id,
        role: "assistant",
        content: content.trim()
    });
    res.status(201).json({
        messages:dummyreply
    })


    }
    catch(err){
             console.log(err);
        res.status(500).json({
            message:"Internal server Error"
        })
    }
}