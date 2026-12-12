const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function getTop3(req,res){
    try{
        const user=await Users.findById(req.user.userId).populate("plays.song");
        if(!user){
            return res.status(404).json({
                "message":"user not found"
            });
        }
        user.plays.sort((a,b)=>b.count-a.count);
        const top3=user.plays.slice(0,3);
        return res.status(200).send(top3);
    }
    catch(Error){
        return res.status(500).json({
            "message":"internal server error"
        });
    }
}
module.exports={getTop3};