const Users=require("../models/User");
const Songs=require("../models/Songs");
const express=require("express");
const router=express.Router(); //mini router will be created instead of app that handles entrie backend

const bcrypt=require("bcrypt");

router.post("/login",async (req,res)=>{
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
        return res.status(200).json({
            "message":"User Logined Successfully!",
            "userId":user._id
        });
    }
    catch(Error){
        console.log(Error);
        res.status(404).json({
            "message":"internal server error"
        });
    }
})
router.post("/create-user", async (req,res)=>{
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
        return res.status(201).json({
            "message" :"User created Successfully!",
            "userId": newUser._id
        });
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            "message":"Internal Server error"
        })
    }

})

router.get("/:id/likedSongs",async (req,res)=>{
    try{
        const id=req.params.id;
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
})

router.post("/:id/addToLiked/:sid",async (req,res)=>{
    try{
        const user=await Users.findById(req.params.id);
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
});

router.delete("/:id/deleteFromLiked/:sid",async (req,res)=>{
    try{
        const user=await Users.findById(req.params.id);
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
})
router.get("/:id/getUserName",async (req,res)=>{
    const user=await Users.findById(req.params.id);
    return res.status(200).json({
        "username":user.username
    });
})
router.patch("/:id/current/:sid",async (req,res)=>{
    try{
        const user= await Users.findById(req.params.id);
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
})

router.get("/:id/getTop3",async (req,res)=>{
    try{
        const user=await Users.findById(req.params.id).populate("plays.song");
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
});

router.get("/:id/getRecentSongs",async (req,res)=>{
    try{
        const user=await Users.findById(req.params.id).populate("recents");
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
});

router.patch("/:id/addToRecent/:sid", async (req, res) => {
    try {
        const user = await Users.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const song = await Songs.findById(req.params.sid);

        if (!song) {
            return res.status(404).json({
                message: "Song not found"
            });
        }

        // Remove the song if it already exists
        const index = user.recents.findIndex(
            recentSong => recentSong.toString() === req.params.sid
        );

        if (index !== -1) {
            user.recents.splice(index, 1);
        }

        // Push the newly played song to the top
        user.recents.unshift(song._id);

        // Maintain only the top 3 recent songs
        if (user.recents.length > 3) {
            user.recents.pop();
        }

        await user.save();

        return res.status(200).json({
            message: "Recent songs updated",
            recents: await user.populate("recents")
        });
    }
    catch (Error) {
        console.log(Error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});
router.get("/:id/alreadyLiked/:sid",async (req,res)=>{
    try{
        const user=await Users.findById(req.params.id);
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
})
module.exports=router;
