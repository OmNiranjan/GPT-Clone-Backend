import jwt from "jsonwebtoken"// token ko verify/match kr ske ki sahi hai ki nhi
import User from "../model/userSchema";

const authUserMiddleware = async ()=>{
        try{
              const{token}=req.cookies;
              const payload = jwt.verify(token,process.env.JWT_SECRET);

              // yha ab aaisa bhi to ho skta hai ki user apna account delete kr diya ho ... but token ka
              // expiry time aabhi khatam nhi hua ho....so iss case me to access nhi denge apan
              // ..so apan ko apne database me bhi check krna prega 
              // ki agar wha pr user exist kr rha hai mtlb acc delete nhi hua hai
              // and agar wha pr ni kr rha exist mtlb acc delete kr diya hai
              const ExistingUser = await User.findById(payload.id);
              if(!ExistingUser){
                return res.status(404).json({
                    message:"user does not exist"
                })
              }
 
              req.user = ExistingUser;// req me apan ek object(i.e user) bana kr apne user ki poori info 
                                    // pass kr diya...taki jb profile show krna ho to fir se call na krna
                                    // hame backend ko

             next();// wo jaha se authUserMiddleware ko call kiya gya hai(userRouter se)
             //...wha pr next fxn ...("/profile",authUserMiddleware,profile)..i.e profile
             // ko call kr do...bcoz abb verification ho chuka hai user ka



        }


        catch(err){
                  console.log(err);
//इसे ऐसे समझें:
//* { ... } (Curly Braces): इनका मतलब ही है कि आप एक नया ऑब्जेक्ट बना रहे हैं।
//* ऑब्जेक्ट के अंदर (key: value): आप तय कर रहे हैं कि इस नए ऑब्जेक्ट में कौन-सा डेटा किस नाम से जाएगा (जैसे name की जगह existingUser.name की वैल्यू)।
//* .json(...) का काम: Express इस JavaScript ऑब्जेक्ट को ऑटोमैटिक JSON फॉर्मेट में बदलकर नेटवर्क के ज़रिए सामने वाले को भेज देता है।
//संक्षेप में: आपने डेटाबेस से आए बड़े डेटा (existingUser) में से अपनी ज़रूरत की चीज़ें निकालीं, उन्हें एक नए ऑब्जेक्ट में पैक किया, और रिस्पॉन्स में भेज दिया।
                  return res.status(500).json({
                    message:"Internal Server Error"
                })
        }
}
export default authUserMiddleware;