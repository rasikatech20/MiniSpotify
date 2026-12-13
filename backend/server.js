const mongoose=require("mongoose");
const express=require("express");
const cors=require("cors");
const app=express();

app.use(cors()); 
app.use(express.json());

const dotenv=require("dotenv");
dotenv.config();

//registering the routers to the server
const userRoutes=require("./routes/userRoutes");
app.use("/api/users",userRoutes); //this connects router to the app

const songRoutes=require("./routes/songRoutes");
app.use("/api/songs",songRoutes);

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("MongoDB connected succesfullyy");
}).catch(error=>{
    console.log("MongoDB connection failed",error);
})

app.listen(process.env.PORT,()=>{
    console.log("backend running!");
})