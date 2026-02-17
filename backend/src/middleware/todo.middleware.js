import { User } from "../models/user.models.js";
import errorResponce from "../utils/errors.js";
import jwt from "jsonwebtoken";

async function getAccessToken(req,res,next){
    try {
        const cookies = req.cookie;
        if(!cookies){
            console.log("unautherized servise cookies not found")
            throw new errorResponce(400,"unautherized servise");
        } 
        const accessToken = cookies.accessToken
        if(!accessToken) {
            console.log("access token not found")
            throw new errorResponce(500,"server error");
        }
        const unpackAccessToken = await jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET)
        if(!unpackAccessToken){
            console.log("unpack access token not found")
            throw new errorResponce(401,"unautherized service");
        } 
        const userId = unpackAccessToken._id;
        if(!userId){
            console.log("userId not found")
            throw new errorResponce(500,"server error");
        }
        const username = unpackAccessToken.username;
        if(!username){
            console.log("username not found")
            throw new errorResponce(500,"server error");
        }
        const correctUser = await User.findById(userId)
        if(!correctUser){
            throw new errorResponce(401,"unautherized service");
        }
        const userdata = {userId,username}
        res.userdata= userdata
        next()
    } catch (error) {
        return res
        .status(error.code||500)
        .json({
      success: false,
      message: error.message,
        })
    }

}

export {getAccessToken}