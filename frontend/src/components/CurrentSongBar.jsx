import {useState,useEffect} from "react"
import "../style/CurrentSongBar.css"
import {useParams} from "react-router-dom"
import axios from "axios"
import api from "../api.js"

export default function CurrentSongBar({s, onRecentUpdated}){
    const [song,setSong]=useState("");
    const {id}=useParams();
    async function addToRecents(s){
        try{
            const url=`/users/${id}/addToRecent/${s._id}`;
            const response=await api.patch(url);
            onRecentUpdated();
        }
        catch(Error){
            console.log(Error);
        }
    }
    useEffect(()=>{
        setSong(s);
        if(s?._id)
            addToRecents(s);
    },[s]);
    return (
        <div className="current-song-bar">
            <div className="head">
                <h4>♫</h4>
                <h4>Now Playing</h4>
            </div>
            {song=="" &&(
                <h5>No Current Song Playing</h5>
            )}
            {song!="" && (
                <div className="song-card">
                    <img src={song.imageURL} alt="song pic" />
                    <div className="desc">
                        <h3>{song.songName}</h3>
                        <h4>{song.artist}</h4>
                    </div>
                    <h4>♡</h4>
                </div>
            )}

        </div>
    );
}