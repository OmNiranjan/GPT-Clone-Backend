import Chat from "../model/chatSchema";
import Message from "../model/messageSchema";
//getRecentChat:top 20, getSingleChat , cretechat, deletechat
// req.user = user ki sari info prsesent hai


export const getRecentChat = async(req,res)=>{
    try{
    const chats = await Chat.find({
      userId: req.user._id
    })
      .select("topic updatedAt")
      .sort({ updatedAt: -1 })
      .limit(20);

        res.status(200).json({
      message: "Recent chats fetched successfully",
      chats
    })
    }
    catch(err){
        console.log(err);
        res.status(404).json({
            message:"Internal Server Error"
        })
    }
}

export const getSingleChat = async(req,res)=>{
    try{
      const { chatId } = req.params;

       const chat = await Chat.findOne({
      _id: chatId,
      userId: req.user._id
    });

      if (!chat) {
         return res.status(404).json({
         message: "you are not allowed to access this chat"
      });
    }
    res.status(200).json({
      message: "Chat fetched successfully",
      chat
    });
    }
    catch(err){
        console.log(err);
        res.status(404).json({
            message:"Internal Server Error"
        })
    }
}

export const createChat = async(req,res)=>{
  try {
    const { model } = req.body;

    if (!model) {
      return res.status(400).json({
        message: "Model name is missing"
      });
    }

    const chats  = await Chat.create({
      userId: req.user._id,
      model,
      topic: "New Chat"
    });

    res.status(201).json({
      message: "Chat created successfully",
      chat: {
        id: chats._id,
        topic: chats.topic,
        model: chats.model,
        createdAt: chats.createdAt
      }
    })

  }
    catch(err){
        console.log(err);
        res.status(404).json({
            message:"Internal Server Error"
        })
    }
}

export const deleteChat = async(req,res)=>{
  try {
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

    await Message.deleteMany({
      chatId: chat._id
    });

    await Chat.deleteOne({
      _id: chat._id
    });

    res.status(200).json({
      message: "Chat deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: "Internal server error"
    });
  }
}

