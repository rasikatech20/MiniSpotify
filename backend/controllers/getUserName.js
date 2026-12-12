const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function getUserName(req,res){
    const user=await Users.findById(req.user.userId);
    return res.status(200).json({
        "username":user.username
    });
}
module.exports={getUserName};