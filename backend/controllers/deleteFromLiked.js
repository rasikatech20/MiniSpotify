const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function deleteFromLiked(req,res){
    try{
        const user=await Users.findById(req.user.userId);
        if(!user){
            return res.status(404).json({
                "message":"User Not Found"
            });
        }
        for(let i=0;i<user.likedSongs.length;i++){
            if(user.likedSongs[i].toString()===req.params.sid){
                user.likedSongs.splice(i,1); //splice can be used to remove 1 elem from index i
                break;
            }
        }
        await user.save();
        return res.status(200).json({
            "message":"successfully deleted song from liked songs",
        });
    }
    catch(Error){
        return res.status(404).json({
            "message":"Error in removing from likedsongs"
            }
        );
    }
}
module.exports={deleteFromLiked};