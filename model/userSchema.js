import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  age: {
    type: Number
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  usage: {
    tokenUsed: {
      type: Number,
      default: 0
    },

    tokenLimit: {
      type: Number,
      default: 10000
    },

    resetAt: {
      type: Date,
      default: () => new Date(Date.now() + 5 * 60 * 60 * 1000)
    },

    totalTokenUsed: {
      type: Number,
      default: 0
    }
  }
}, { timestamps: true });

// Yahan humne userSchema ko mongoose.model() mein pass kiya.
//Ab User ek Model ban gaya jo MongoDB collection ke saath interact kar sakta hai.
const User = mongoose.model("User", userSchema);

// Is ek line se kya-kya hota hai?
// 1.Collection ka naam decide hota hai ("User" → users):

//     Mongoose model ke naam ko lowercase aur plural karke database mein collection map karta hai.

//     Isliye "User" se MongoDB ka users collection link hota hai.

//2. Schema ke rules attach hote hain (userSchema):

//       Field types (String, Number), required, unique, default jaise rules ab har query/save par enforce honge.

// 3.CRUD methods milte hain (User object par):

//        Ab aap User.create(), User.find(), User.findByIdAndUpdate(), User.deleteOne() jaise methods chala sakte ho.

// 4.Connection/Driver bridge banta hai:

//         Jab aap User.create(...) call karte ho, toh Mongoose pehle userSchema se validate karta hai, phir MongoDB driver ke through users collection mein document bhejta hai.


export default User;//Iska matlab tumne User Model export kiya hai.