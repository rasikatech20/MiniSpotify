const Users=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const Songs=require("../models/Songs");

async function addToRecents(req, res){
    try {
        const user = await Users.findById(req.user.userId);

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
}
module.exports={addToRecents};