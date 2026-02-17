import apiError from "../utils/errors.js";
import apiResponce from "../utils/apiResponce.js";
import { User } from "../models/user.models.js";
import cookieParser from "cookie-parser";
import errorResponce from "../utils/errors.js";
//ask for username and password
//validate
//check for existing user
//send in mongoose for saving in db
//remove password and refresh token from sending data
//if responce came as success then return success message with user data
async function userRegister(req, res) {
  try {
    const { username, password } = req.body;
    if (username === "" || username === null)
      throw new apiError(400, "username is required");
    if (password === "" || password === null)
      throw new apiError(400, "password is required");

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      throw new apiError(409, "User already exists");
    }

    const userCreationResponce = await User.create({
      username: username.toLowerCase(),
      password,
    });

    const newUser = await User.findById(userCreationResponce._id).select(
      "-password -refreshToken",
    );

    if (!newUser) {
      throw new apiError(500, "server error");
    }

    return res
      .status(201)
      .json(new apiResponce(201, "user registered successfully", newUser));
  } catch (error) {
    res.status(error.code || 500).json({
      success: false,
      message: error.message,
    });
  }
}

//ask for username and password
//check for null or empty string
//ask monogodb for user data using username as its unique
//then use mongodb method to compare stored password and given password
//if password is correct then provide refresh and access token

async function refreshAndAccessToken(userId) {
  try {
    const user = await User.findById(userId);
    if (!user) throw new apiError(500, "server error");
    const refreshToken = await user.generateRefreshToken();
    if(!refreshToken) throw new errorResponce(500,"refresh Token is undefined")
    const accessToken = await user.generateAccessToken();
    if(!accessToken) throw new errorResponce(500,"refresh Token is undefined")
    console.log(accessToken)
    user.refreshToken = refreshToken;
    user.save({ "validateBeforeSave": false });
    return { refreshToken, accessToken };
  } catch (error) {
    throw new apiError(500, `error in refreshAndAccessToken function--> ${error}`);
  }
}

async function userLogin(req, res) {
  try {
    const { username, password } = req.body;
    if (username === "" || username === null)
      throw new apiError(400, "username is required");
    if (password === "" || password === null)
      throw new apiError(400, "password is required");
    const userInstance = await User.findOne({ username });
    if (!userInstance) {
      throw new apiError(500, "server error");
    }
    const isPasswordCorrect = await userInstance.isPasswordCorrect(password); //userInstance is used as it is a mongoose document
    if (!isPasswordCorrect) throw new apiError(401, "password is incorrect ");

    const { refreshToken, accessToken } = await refreshAndAccessToken(
      userInstance._id,
    );

    const userData = await User.findById(userInstance._id).select(
      "-password -refreshToken",
    );
    if (!userData) throw new apiError(500, "db error unable to fetch userData");
    const options = {
      httpOnly: true,
      secure: true,
    };

    return res
      .status(201)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(new apiResponce(201, "user Logged in successfully", userData))

  } catch (error) {
    res.status(error.code || 500).json({
      success: false,
      message: error.message,
    });
  }
}

//userLogout
//check for user cookie
//find refresh token
//from refresh token find userId 
//call userdata using userId 
//delete refresh token from userdata
//delete cookies from browser

async function userLogout(req,res){
  try {
    const deleteUserRefreshToken = await User.findByIdAndUpdate(
      req.userId,
      { $unset: { refreshToken: "" } },
      { new: true }
    )
    if(!deleteUserRefreshToken) throw new errorResponce(500,'Server Error');

    return res
    .status(200)
    .clearCookie("refreshToken")
    .clearCookie("accessToken")
    .json(
      new apiResponce(200,"User is successfully logged Out")
    )
  } catch (error) {
    res.status(error.code || 500).json({
      success: false,
      message: error.message,
    });
  }
}

export { userRegister,userLogin,userLogout };
