import axios from "axios"
import {useState,useEffect} from "react"
import "../style/RecentSongs.css"
import {useParams} from "react-router-dom"
import api from "../api.js"

export default function RecentSongs({s ,setCurrSong, refresh}){
    const [song,setSong]=useState([]);
    const [msg,setMsg]=useState("");
    const {id}=useParams();
    async function getRecentSongs(){
        const url=`/users/${id}/getRecentSongs`;
        try{
            setMsg("");
            const response=await api.get(url);
            setSong(response.data);
        }
        catch(Error){
            if(Error.response)
                setMsg(Error.response.data.message);
        }
    }
    useEffect(()=>{
        getRecentSongs();
    },[s, refresh]);

    return (
        <div className="recents">
            <h3>Top 3 Recently Listened Tracks 🎧</h3>
            {!msg && (  
                song.map((so,index)=>(
                    <div className="song-card" onClick={()=>{setCurrSong(so)}}>
                        <h5>{index+1}</h5>
                        <img src={so.imageURL} alt="song pic" />
                        <div className="specific">
                            <p>{so.songName}</p>
                            <p>{so.artist}</p>
                        </div>
                    </div>
            )))}
            {msg && (
                <h4>{msg}</h4>
            )}
        </div>
    );
}