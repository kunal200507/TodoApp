import jwt from "jsonwebtoken"
import { User } from "../models/user.models.js"
import errorResponce from "../utils/errors.js"
async function checkRefreshToken(req,res,next){
    try {
        const cookie = req.cookies
        if(!cookie) throw new errorResponce(401,"cookie is not present")
        const refreshToken = cookie.refreshToken
        const unpackRefreshToken = jwt.verify(refreshToken,process.env.REFRESH_TOKEN_SECRET)
        const userId = unpackRefreshToken._id
        const checkForUser = await User.findById(userId)
        if(!checkForUser) throw new errorResponce(400,"unautherized request")
        req.userId = userId
        next()
    } catch (error) {
        res.status(error.code || 500).json({
      success: false,
      message: error.message,
        });
    }
}

export {checkRefreshToken}