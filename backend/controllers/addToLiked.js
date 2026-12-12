const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function addToLiked(req,res){
    try{
        const user=await Users.findById(req.user.userId);
        if(!user){
            return res.status(404).json({
                "message":"User not Found"
            });
        }
        let found=false;
        for(let i=0;i<user.likedSongs.length;i++){
            if(user.likedSongs[i].toString() === req.params.sid){
                found=true;
                break;
            }
        }
        if(found){
            return res.status(404).json({
                "message":"Song already exists in your Liked Songs"
            });
        }
        //to create a whole new document only we use .create() not for updates
        user.likedSongs.push(req.params.sid);
        await user.save();

        res.status(200).json({
            "message":"Song added to your Liked Songs!"
        });
    }
    catch(Error){
        res.status(404).json({
            "message":"Problem in adding it to liked song"
        });
    }
}
module.exports={addToLiked};