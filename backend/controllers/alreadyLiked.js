const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function alreadyLiked(req,res){
    try{
        const user=await Users.findById(req.user.userId);
        if(!user){
            return res.status(404).json({
                "message":"user not found"
            });
        }
        for(let i=0;i<user.likedSongs.length;i++){
            if(user.likedSongs[i].toString()===req.params.sid){
                return res.status(200).json({
                    "message":"present in liked songs"
                });
            }
        }
        return res.status(404).json({
            "message":"song not in liked songs"
        });
    }
    catch(Error){
        return res.status(500).json({
            "message":"internal server error"
        });
    }
}
module.exports={alreadyLiked};