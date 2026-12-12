const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function getRecentSongs(req,res){
    try{
        const user=await Users.findById(req.user.userId).populate("recents");
        if(!user){
            return res.status(404).json({
                "message":"user not found"
            });
        }
        if(user.recents.length===0){
            return res.status(404).json({
                "message":"No Recent Songs Found"
            });
        }
        return res.status(200).send(user.recents);
    }
    catch(Error){
        return res.status(500).json({
            "message":"internal server error"
        });
    }
}
module.exports={getRecentSongs};