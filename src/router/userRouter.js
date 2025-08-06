import { Router } from "express";
import { userRegister } from "../controller/userController.js";

const userRouter = Router();

userRouter.route("/register").post(userRegister);



export default userRouter