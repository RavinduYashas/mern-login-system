import e from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { errorHandler } from "../utils/error.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res, next) => {
  const { username, email, password } = req.body;
  const hashedpassword = bcrypt.hashSync(password, 10);
  const newUser = new User({ username, email, password: hashedpassword });

  try {
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    // console.log(error.message);
    // res.status(409).json({ message: "User already exists"+ error.message });
    // next(error);// Pass the error to the next middleware
    next(errorHandler(500, "User already exists: " + error.message));
  }
};

export const signin = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const validUser = await User.findOne({ email });
    if (!validUser) return next(errorHandler(404, "User not found"));

    const isPasswordValid = bcrypt.compareSync(password, validUser.password);
    if (!isPasswordValid) return next(errorHandler(400, "Invalid Credentials"));

    const token = jwt.sign(
      { id: validUser._id, isAdmin: validUser.isAdmin },
      process.env.JWT_SECRET
      // { expiresIn: "3d" }// Token expires in 3 days
    );

    const { password: pass, ...rest } = validUser._doc; // Exclude password from the response

    res
      .cookie("access_token", token, {
        httpOnly: true,
        // secure: true, // Use true if your site is served over HTTPS
        // sameSite: "strict", // Helps prevent CSRF attacks
      })
      .status(200)
      .json({
        message: "User logged in successfully",
        user: {
          id: validUser._id,
          username: validUser.username,
          email: validUser.email,
          isAdmin: validUser.isAdmin,
        }, // Return user data without password
      });
    // status(200).json(validUser);// Return user data without password
    // status(200).json(rest); // Return user data without password
  } catch (error) {}
};

export const google = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (user) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      const { password, ...rest } = user._doc; // Exclude password from the response
      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json({
          message: "User logged in successfully",
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            isAdmin: user.isAdmin,
          }, // Return user data without password
        });
    } else {
      const generatedPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8); // Generate a random password
      const hashedPassword = bcrypt.hashSync(generatedPassword, 10); // Hash the password
      const newUser = new User({
        username:
          req.body.username.split(" ").join(" ").toLowerCase() +
          Math.random().toString(36).slice(-4),
        email: req.body.email,
        password: hashedPassword,
        avatar: req.body.photo,
        isAdmin: false, // Default to false for new users
        // googleId: req.body.googleId, // Include Google ID
      });

      await newUser.save();
      const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);
      const { password, ...rest } = newUser._doc; // Exclude password from the response
      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json(rest);
    }
  } catch (error) {
    next(error);
  }
};
 

//  const token = jwt.sign(
//                 { id: user._id,
//                     //isAdmin: user.isAdmin
//                 },process.env.JWT_SECRET,
//                 // { expiresIn: "3d" }// Token expires in 3 days
//             );

//             const { password, ...rest } = user._doc; // Exclude password from the response

//             res.cookie("access_token", token, {
//                 httpOnly: true,
//                 // secure: true, // Use true if your site is served over HTTPS
//                 // sameSite: "strict", // Helps prevent CSRF attacks
//             }).status(200).json({
//                 message: "User logged in successfully",
//                 user: {
//                     id: user._id,
//                     username: user.username,
//                     email: user.email,
//                     isAdmin: user.isAdmin,
//                 },// Return user data without password
//             });

export const signout = async(req, res, next) =>{
  try {
    res.clearCookie('access_token');
    res.status(200),json("User has been logged out!!")

  } catch (error) {
    next(error);
  }
};