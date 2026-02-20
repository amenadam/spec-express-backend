import express from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUser,
  updateUser,
} from "../controllers/users.controller.js";

const userRoute = express.Router();

userRoute.get("/", getAllUsers);
userRoute.get("/:id", getUser);

userRoute.post("/", createUser);

userRoute.put("/:id", updateUser);

userRoute.delete("/:id", deleteUser);

export default userRoute;
