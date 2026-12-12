const mongoose=require("mongoose");
const songSchema = new mongoose.Schema({
    'songName':{
        type : String,
        required : true
    },
    'artist':{
        type : String,
        required : true
    },
    'imageURL' : {
        type : String,
        required :true
    },
    'songURL' : {
        type : String,
        required :true
    },
    'genre' : {
        type : String,
        required :true
    }
}); 
module.exports = mongoose.model("Song",songSchema); 