import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
const registerUser=async(req,res)=>{
    try{
    const {username,email,password}=req.body;
    if (!username||!email||!password){
        return res.status(400).json({
            "success":false,
            "message":"All fields must be filled"
        });
    };
    const duplicate=await User.findOne({
        $or:[
            {"username":username},
            {"email":email}
        ]
    });
    if (duplicate){
        return res.status(409).json({
            "success":false,
            "message":"Username or email already exists"
        });
    };
    const hashedPassword= await bcrypt.hash(password,10);
    const user=await User.create({
        username,
        email,
        password:hashedPassword
    });
    res.status(201).json({
        "success":true,
        "message":"User registered successfully"

});
}
catch(error){
    console.error("Registration error:", error);

    return res.status(500).json({
        "success": false,
        "message": "Something went wrong while registering the user"
    });
}
};
const loginUser=async(req,res)=>{
    try{
    const{email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            "success":false,
            "message":"All fields are required"
        });
    };
    const user=await User.findOne({email});
    if (!user){
        return res.status(404).json({
            "success":false,
            "message":"User does not exist"
        });
    };
    const isPasswordCorrect=await bcrypt.compare(
        password,
        user.password
    );
    if(!isPasswordCorrect){
        return res.status(401).json({
            "success":false,
            "message":"Invalid email or password"
        });
    };
    const token= jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"1d"},
    );
    return res.status(200).json({
        "success":true,
        "message":"Login successful",
        token
    })
}
catch(error){
    console.log("Login error:",error);
    return res.status(500).json({
        "success":false,
        "message":"Some error occurred while logging in"
    });
};
};
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "User profile fetched successfully",
      user
    });

  } catch (error) {
    console.error("Profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch user profile"
    });
  }
};
export {registerUser,loginUser,getUserProfile};