const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function createUser(req,res){
    try{
        if(!req.body.username || !req.body.password){
            return res.status(404).json({
                "message":"Credential Field cannot be Empty!"
            });
        }
        const user=await Users.findOne({
            "username":req.body.username
        });
        if(user){
            return res.status(404).json({
                "message":"User already exists!"
            });
        }
        const hashedPass=await bcrypt.hash(req.body.password,12);
        const newUser=await Users.create({
            "username" : req.body.username,
            "password" : hashedPass,
            "likedSongs" : [],
            "plays":[],
            "recents":[]
        });
        const token=jwt.sign(
                    {userId:newUser._id},
                    process.env.JWT_SECRET,
                    {expiresIn :"1h"}
                );
        return res.status(201).json({
            "message" :"User created Successfully!",
            "token":token,
            "userId": newUser._id
        });
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            "message":"Internal Server error"
        })
    }

}
module.exports={createUser};