import errorResponce from "../utils/errors.js";
import jwt from "jsonwebtoken";

async function getAccessToken(req,res,next){
    const cookies = req.cookie;
    if(!cookies) throw new errorResponce(400,"unautherized servise cookie not found")
    const accessToken = cookies.accessToken
    if(!accessToken) throw new errorResponce(500,"access token not found");
    const unpackAccessToken = await jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET)
}