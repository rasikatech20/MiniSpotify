const Users=require("../models/User");
const Songs=require("../models/Songs");
const express=require("express");
const router=express.Router(); //mini router will be created instead of app that handles entrie backend

router.get("/search/:keyword",async (req,res)=>{
    try{
        const songs = await Songs.find({
            $or :[
                {songName : {$regex : req.params.keyword ,$options : "i"}},
                {artist : {$regex : req.params.keyword ,$options : "i"}},
                {genre : {$regex : req.params.keyword ,$options : "i"}}
            ]
        });
        if(songs.length==0){
            return res.status(404).json({
                "message":"No such Song/Artist found!"
            });
        }
        songs.sort((a, b) => {
            const aStarts = a.songName.toLowerCase().startsWith(req.params.keyword.toLowerCase());
            const bStarts = b.songName.toLowerCase().startsWith(req.params.keyword.toLowerCase());

            return bStarts - aStarts;
        });
        res.status(200).json(songs);
    }
    catch(Error){
        console.log(Error);
    }
});

module.exports=router;