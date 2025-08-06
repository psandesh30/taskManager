import { User } from "../model/userSchema.js";

export const userRegister = async(req,res,next)=>{
    try {
        let data = req.body;
        let password = data.password;

        
        let hashedPassword = await bcrypt.hash(password,10);
        
        data={
            ...data,
            password:hashedPassword,
        }

        let user = await User.create(data);
        res.status(201).json({
            success:true,
            message:"User Registered Successfully",
            result:user,
        })


    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message,
        })
    }
}