const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

async function login(req,res){
    try{
        if(!req.body.username || !req.body.password){
            return res.status(404).json({
                "message":"Credential Field cannot be Empty!"
            });
        }
        const user=await Users.findOne({
            "username":req.body.username
        });
        if(!user){
            return res.status(404).json({
                "message":"invalid Username"
            });
        }
        const verify=await bcrypt.compare(req.body.password,user.password);
        if(!verify){
            return res.status(404).json({
                "message":"invalid Password"
            });
        }
        //if password matches,generate a token
        const token=jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn :"1h"}
        );

        return res.status(200).json({
            "message":"User Logined Successfully!",
            "token":token,
            "userId":user._id
        });
    }
    catch(Error){
        console.log(Error);
        res.status(404).json({
            "message":"internal server error"
        });
    }
}
module.exports={login};