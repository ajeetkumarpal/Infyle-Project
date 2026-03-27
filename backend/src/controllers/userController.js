import mongoose from "mongoose";
import { User } from "../schema.js/userSchema.js";
import bcrypt from "bcrypt";

export const register = async (req, res) => {
  try {
    const userDetail = req.body;
    const userExist = await User.findOne({email:userDetail.email});
    if (userExist) {
      return res
        .status(409)
        .json({ message: "user already exist", success: false });
    }
    const newUser = await User.create(userDetail);
    res
      .status(201)
      .json({ message: "successfull register",statusCode:201,  success: true, data: newUser });
  } catch (error) {
    console.log("error in register controller", error);
    res.status(500).json({ message: error.message, success: false });
  }
};

export const login = async (req, res) => {
  try {
    const userDetail = req.body;
    const user = await User.findOne({email:userDetail.email});
    if (!user) {
      return res
        .status(401)
        .json({ message:"Invalid email or password", success: false });
    }
    const password = await bcrypt.compare(userDetail.password, user.password);
    if (!password) {
      return res
        .status(401)
        .json({ message:"Invalid email or password", success: false });
    }
    //here you create jwt token 
    res
      .status(200)
      .json({ message: "successfull login",statusCode:200, success: true, data: user });
  } catch (error) {
    console.log("error in login controller", error);
    res.status(500).json({ message: error.message, success: false });
  }
};
