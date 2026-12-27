import {z} from zod

export const SignUpSchema= z.object({
   name:z.string()
   .trim()
   .min(3,"Minimum length should be 3")
   .max(30,"Maximum length should be 30"),

   age:z.number()
   .min(10,"minimum age should be 10")
   .max(100,"mazimum age should be 100")
   .optional(),

   password: z.string()
   .min(8)
   .max(30)
   .regex(/[A-Z]/,"yr password should be atleadt 1 capital letter") 
   .regex(/[0-9]/,"yr password should be atleadt 1 number letter")  
   .regex(/[,?/>!~`]/,"yr password should be atleadt 1 special letter"),

   email: z.preprocess(
    (value)=>typeof value == "string" ? value.trim().toLowerCase():"",
    z.email("Email must be valid")
   )
})

export const loginUpSchema= z.object({
   password: z.string()
   .min(8)
   .max(30)
   .regex(/[A-Z]/,"yr password should be atleadt 1 capital letter") 
   .regex(/[0-9]/,"yr password should be atleadt 1 number letter")  
   .regex(/[,?/>!~`]/,"yr password should be atleadt 1 special letter"),

   email: z.preprocess(
    (value)=>typeof value == "string" ? value.trim().toLowerCase():"",
    z.email("Email must be valid")
   )
})