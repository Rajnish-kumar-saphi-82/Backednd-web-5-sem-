import { Router } from "express";
import {  AdminUserController} from "../../controllers/admin/user.controller";
import { authorizedMiddleware, adminMiddleware } from "../../middlewares/authorized.middleware";
import userRouter from "../user.route";
import app from "../../app";

const adminuserRouter = Router();
const adminUserController = new AdminUserController();

adminuserRouter.post(
    "/create",
    authorizedMiddleware,
    adminMiddleware,
    adminUserController.createUser
);

app.use(
    "/api/v1/auth", userRouter);  //user realted routes

    app.use(
    "/api/v1/admin/users", adminuserRouter);  


//rest of admin user routes

export default adminuserRouter;