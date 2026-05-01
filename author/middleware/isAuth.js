import User from "../../User/middleware/isAuth.js";
import jwt from 'jsonwebtoken';

const isAuth = async(req,res,next)=>{

    try {
        const token = req.headers.authorization;
        
        if(!token){
           return res.status(400).json({error:"Token not valid"})
        }
        
        const verifyToken = jwt.verify(token,process.env.JWT_SECRET);  // toen generate k time pr SECERET_KEY ka use kiya tha to verify k time pr b usi ka use karenge ki user ki id mil jaye
        
        const rootUser = await User.findOne({_id:verifyToken.user._id});

        if(!rootUser){
            throw new Error("User Not Found");
        }

        req.token = token;
        req.rootUser =  rootUser;
        req.userId = rootUser._id;
        req.userMainId = rootUser.id;       //give only ID in form of STRING

        next();
    } catch (error) {
        res.status(400).json({error:"Unauthorized User"});
    }
}

export default isAuth;