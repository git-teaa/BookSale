import User from "../models/User.js";
import bcrypt from "bcrypt";
import { checkValidationErrors } from "../utils/index.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { email, username } = req.body;

  const existingMail = await User.findOne({
    email,
  });
  const existingUsername = await User.findOne({
    username,
  });

  try {
    const newUser = await User.create(req.body);
    newUser.password = undefined;
    return res.status(201).json({
      message: "User created successfully",
      user: newUser,
    });
  } catch (error) {
    if (existingMail) {
      return res.status(400).json({
        error: "This email already has been created",
      });
    } else if (existingUsername) {
      return res.status(400).json({
        error: "This username already has been created.",
      });
    }

    checkValidationErrors(error, "register", res);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        error: "Email or password is incorrect",
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({
        error: "Incorrect password",
      });
    }

    user.password = undefined;
    const expirationTime = 60 * 60 * 24 * 7;

    //Generate Token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
      // expiresIn: process.env.JWT_EXPIRE_TIME,
      expiresIn: expirationTime
    });

    return res.status(200).json({
      message: "User login successfully",
      user,
      token,
    });
  } catch (error) {
    checkValidationErrors(error, "login", res);
  }
};
