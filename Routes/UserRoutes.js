import express from 'express'
import { SignUp } from '../Controllers/UserController.js';

const UserRoutes = express.Router();

UserRoutes.post("/users",SignUp)

export default UserRoutes