import User from "../model/userSchema.js";
import bcrypt from "bcrypt"; // user ke password ko hash krne ke liye
import jwt from "jsonwebtoken" //user ko token assign krne ke liye..taki hr page ke liye usse userid & password na likhna pre
import { SignUpSchema,loginUpSchema } from "../validators/Uservalidator.js";



const createToken = (id,email)=>{
     if(!process.env.JWT_SECRET){
        throw new error ("JWT token secret key is missing")
     }

    const token = jwt.sign({id,email},process.env.JWT_SECRET,{expiresIn:"1h"});
    return token;
}
const cookiesOptions ={
     httpOnly:true,
     secure:false,
     maxage:60*60*1000
}

//login
//logout
//signup 
//profile
export const signup = async(req,res)=>{
     try{
             // validating data
            const result = SignUpSchema.safeparse(req.body); // yha we use safeparse not parse...bcoz parse likhne pr agar
                                             // signupschema se match nhi krta to error bhej deta...to ki catch block me jata and user to "interanl server error" show hota
                                             // but safeparse use krne se apan sidha bach jayenge
                                             // lac 4 chatgpt timing 51:23
                                             // safeparse ek obj retur krta hai jisko apan check kr skteh hai ki valid ahi ki nhi
            if(!result.success){
                return result.status(400).json({
                    message: result.error.issues[0].message
                })
            }          
            const {name,age,email,password}=result.data;                       
            
            const user = await User.findOne({email});
            if(user){
                return res.status(409).json({
                    message:"email id already exist bro"

                })
            }
            const hashPassword =await bcrypt.hash(password,12);

            const UserCreated = User.create({
                name,
                age,
                email,
                password:hashPassword
            });
            // token create krte hai abb
            const token= createToken(UserCreated._id,email);

            // abb is token ko cookie me daaal dete hai taki browser ke pass store ho jaye ye token
            res.cookie("token",token,cookiesOptions);//ye jo dusra wala token likha hai wo apna jwt-string hai
                                      //jisme head + pauload + digital_Signature store hai
                                // or phla wala token to cookie ka naam hai(key)...i.e token

            //  user ko msg kr dete hai ki ho gya create unka acc;
            res.status(201).json({
                nessage:"user  created Successfully",
                name,
                age,
                email
            })

     }
     catch(err){
        console.log(err);// ye sirf hmko he dikhega...and aaisa isliye kiye ki hame pata lge ki error kha pr aa rha hai

        // or ye apan user ko dikhayange
        res.status(500).json({
            message:"Internal server Error"
        })
    }
}
export const login = async(req,res)=>{

    try{
         const result = loginUpSchemaSchema.safeparse(req.body);
            if(!result.success){
                return result.status(400).json({
                    message: result.error.issues[0].message
                })
            }  
         const {email,password}=result.body;
            

            //verify the password
           const existinguser= await User.findOne({email})
           if( !existinguser){
               return res.status(401).json({message:"invalid credentials"})
           }

           //match the password
           const isMatch = await bcrypt.compare(password,existinguser.password);
           if(!isMatch){
            return res.status(401).json({message:"invalid credentials"})
           }

            const token= createToken(existinguser._id,email);
             res.cookie("token",token,cookiesOptions);

            //  user ko msg kr dete hai ki ho gya create unka acc;
            res.status(200).json({
                message:"user  logged-in Successfully",
                name:existinguser.name,
                age:existinguser.age,
                usage:existinguser.usage
            })
    }
    catch(err){
             console.log(err);
        res.status(500).json({
            message:"Internal server Error"
        })
    }

}
export const logout = async(req,res)=>{
       res.clearCookie("token",{
           httpOnly:true,
           secure:false
       })
}

// export const profile = async(req,res)=>{
//        try{
//         const{email}=req.body;

//        if(!email){
//          return res.status(400).json({
//             message:"Email is missing"
//          })
//        }

//        const existingUser= await User.findOne({email});

//        if(!existingUser){
//          return res.status(404).json({message:"user not found on this email"})
//        }

// //इसे ऐसे समझें:
// //* { ... } (Curly Braces): इनका मतलब ही है कि आप एक नया ऑब्जेक्ट बना रहे हैं।
// //* ऑब्जेक्ट के अंदर (key: value): आप तय कर रहे हैं कि इस नए ऑब्जेक्ट में कौन-सा डेटा किस नाम से जाएगा (जैसे name की जगह existingUser.name की वैल्यू)।
// //* .json(...) का काम: Express इस JavaScript ऑब्जेक्ट को ऑटोमैटिक JSON फॉर्मेट में बदलकर नेटवर्क के ज़रिए सामने वाले को भेज देता है।
// //संक्षेप में: आपने डेटाबेस से आए बड़े डेटा (existingUser) में से अपनी ज़रूरत की चीज़ें निकालीं, उन्हें एक नए ऑब्जेक्ट में पैक किया, और रिस्पॉन्स में भेज दिया।
//        return res.status(201).json({
//         name:existingUser.name,
//         age: existingUser.age,
//         usage:existingUser.usage,
//         email:existingUser.email
//        })
//     }
//     catch(err){
//              console.log(err);
//         res.status(500).json({
//             message:"Internal server Error"
//         })
//     }

// }

export const profile = async(req,res)=>{
    try{
        // profile show kro abb...since authantication to phle he kra liye apan...("/profile",authUserMiddleware,profile)
        return res.status(201).json({
            name:req.user.name,
            age:req.user.age,
            usage:req.user.usage,
            email:req.user.email
       })
    }
    catch(err){
            console.log(err);
        res.status(500).json({
            message:"Internal server Error"
        })
    }
}