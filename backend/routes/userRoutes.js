const Users=require("../models/User");
const Songs=require("../models/Songs");
const express=require("express");
const router=express.Router(); //mini router will be created instead of app that handles entrie backend

const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const dotenv=require("dotenv");

//middleware
const auth = require("../middleware/auth");


const {login}=require("../controllers/login.js");
router.post("/login",login); //in login we dont have auth-coz they have to be public since only after them we get tokens

const {createUser}=require("../controllers/createUser.js");
router.post("/create-user",createUser);

//others all are protected routes
const {getLiked}=require("../controllers/getLiked.js");
router.get("/:id/likedSongs",auth,getLiked);

const {addToLiked}=require("../controllers/addToLiked.js");
router.post("/:id/addToLiked/:sid",auth,addToLiked);

const {deleteFromLiked}=require("../controllers/deleteFromLiked.js");
router.delete("/:id/deleteFromLiked/:sid",auth,deleteFromLiked);

const {getUserName}=require("../controllers/getUserName.js");
router.get("/:id/getUserName",auth,getUserName);

const {incCurrentSong}=require("../controllers/incCurrentSong.js");
router.patch("/:id/current/:sid",auth,incCurrentSong);

const {getTop3}=require("../controllers/getTop3.js");
router.get("/:id/getTop3",auth,getTop3);

const {getRecentSongs}=require("../controllers/getRecentSongs.js");
router.get("/:id/getRecentSongs",auth,getRecentSongs);

const {addToRecents}=require("../controllers/addToRecent.js");
router.patch("/:id/addToRecent/:sid",auth, addToRecents);

const {alreadyLiked}=require("../controllers/alreadyLiked.js");
router.get("/:id/alreadyLiked/:sid",auth,alreadyLiked);

module.exports=router;