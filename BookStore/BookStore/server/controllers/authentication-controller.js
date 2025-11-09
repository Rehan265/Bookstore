import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

//========================================================
const registerUser = async (request, responce) => {
  try {
    const { userName, userEmail, userPassword } = request.body;
    if (!userName || !userEmail || !userPassword) {
      responce.status(404);
      throw new Error("All Fields Are Required");
    }

    const userExists = await User.findOne({ userEmail });
    if (userExists) {
      responce.status(404);
      throw new Error("User Already Exists");
    }

    const hashedPassword = await bcrypt.hash(userPassword, 10);

    const userCreated = await User.create({
      userName,
      userEmail,
      userPassword: hashedPassword,
    });

    responce.status(201).json({
      success: true,
      msg: "Account Registered Successfully",
      userId: userCreated?._id,
    });
  } catch (error) {
    responce.status(404);
    throw new Error(error?.message);
  }
};

//========================================================
const LoginUser = async (request, responce) => {
  try {
    const { userEmail, userPassword } = request.body;
    if (!userEmail || !userPassword) {
      responce.status(404);
      throw new Error("All Fields Are Required");
    }

    const userData = await User.findOne({ userEmail });
    if (!userData) {
      responce.status(404);
      throw new Error("User Not found");
    }

    if (await bcrypt.compare(userPassword, userData.userPassword)) {
      const token = jwt.sign(
        {
          userData: {
            userId: userData?._id,
            userName: userData.userName,
            userEmail: userData.userEmail,
          },
        },
        process.env.SECRET_KEY,
        {
          expiresIn: "50m",
        }
      );

      responce.status(200).send(token);
    } else {
      responce.status(404);
      throw new Error("Invalid Password");
    }
  } catch (error) {
    responce.status(404);
    throw new Error(error?.message);
  }
};

//========================================================

const checkAuth = async (request, responce) => {
  const { token } = request.body;

  jwt.verify(token, process.env.SECRET_KEY, (err, data) => {
    if (err) {
      responce.status(200);
      responce.status(200).json({
        success: false,
        msg: "Invalid Token",
      });
    }
    responce.status(200).json({
      success: true,
      data: data.userData,
    });
  });
};

//========================================================

export { registerUser, LoginUser, checkAuth };
