import express from "express";
import {
  checkAuth,
  LoginUser,
  registerUser,
} from "../controllers/authentication-controller.js";

const authenticationRouter = express.Router();

authenticationRouter.route("/register").post(registerUser);
authenticationRouter.route("/login").post(LoginUser);
authenticationRouter.route("/check-auth").post(checkAuth);

export default authenticationRouter;
