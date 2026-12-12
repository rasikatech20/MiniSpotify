const mongoose=require("mongoose");
const userSchema = new mongoose.Schema({
    "username":String,
    "password":String,
    "likedSongs": [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song"
    }],
    "plays" :[{
        song:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Song"
        },
        count:{
            type:Number,
            default:0
        }
    }],
    "recents":[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song"
    }]
});
module.exports = mongoose.model("users",userSchema);
//i need to work on impl plays in data