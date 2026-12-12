const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function incCurrentSong(req,res){
    try{
        const user= await Users.findById(req.user.userId);
        if(!user){
            return res.status(404).json({
                "message":"Invalid user"
            });
        }
        let found=false;
        for(let i=0;i<user.plays.length;i++){
            if(user.plays[i].song.toString()==req.params.sid){
                user.plays[i].count++;
                found=true;
                break;
            }
        }
        if(!found){
            const newSong={
                'song':req.params.sid,
                'count':1
            };
            user.plays.push(newSong);
        }
        await user.save();
        return res.status(200).json({
            "message":"updated"
        });
    }
    catch(Error){
        res.status(500).json({
            "message":"internal server error"
        });
    }
}
module.exports={incCurrentSong};