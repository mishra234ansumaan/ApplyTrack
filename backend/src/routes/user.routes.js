import { verifyJWT } from "../middleware/auth.middleware.js";
import {Router} from "express";
import { registerUser,loginUser,getUserProfile } from "../controllers/user.controller.js";
const router=Router();
router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/profile",verifyJWT,getUserProfile,(req,res)=>{
    res.status(200).json({
        "success":true,
        "message":"User authenticated successfully",
        user:req.user
    });
});
export default router;