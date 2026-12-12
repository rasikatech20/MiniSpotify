const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function getLiked(req,res){
    try{
        const id=req.user.userId;
        const user= await Users.findById(id).populate("likedSongs");
        if(!user){
            return res.status(404).json({
                "message":"User not found",
            })
        }
        res.status(200).json(user.likedSongs);
    }catch(Error){
        res.status(404).json({
            "message":"error fetching liked songs",
        });
    }
}
module.exports={getLiked};