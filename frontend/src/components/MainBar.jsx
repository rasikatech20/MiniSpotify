import axios from "axios"
import {useState,useEffect} from "react"
import {useParams} from "react-router-dom"
import "../style/MainBar.css"
import api from "../api.js"

export default function MainBar({s,setCurrent}){
    const [songs,setSongs]=useState([]);
    const [msg,setMsg]=useState("");
    const {id}=useParams();
    async function getTop3Songs(){
        try{
            const url=`/users/${id}/getTop3`;
            const response=await api.get(url);
            setSongs(response.data);
        }
        catch(Error){
            if(Error.response)
                setMsg(Error.response.data.message);
        }
    }
    useEffect(()=>{getTop3Songs()},[s]);//it must update whenever current song playing changes
    
return (
    <div className="top-tracks">

        <div className="top-tracks-heading">
            <p>YOUR WEEKLY CHART</p>
            <h2>TOP 3 TRACKS</h2>
            <span>♪ YOUR MOST PLAYED SONGS ♪</span>
        </div>

        {songs.length === 0 && (
            <div className="initialTop">
                <h4>{msg || "Start listening to discover your top tracks!"}</h4>
            </div>
        )}

        {songs.length !== 0 && (
            <div className="top-tracks-grid">
                {songs.map((play, index) => (
                    <div onClick={()=>{setCurrent(play.song)}}className={`top-track-card ${index === 1 ? "featured" : ""}`} key={play.song?._id || index}>
                        <span className="track-rank">
                            {index + 1}
                        </span>

                        <div className="track-content">
                            <img
                                src={play.song.imageURL}
                                alt={play.song.songName}
                            />

                            <div className="track-info">
                                <h3>{play.song.songName}</h3>
                                <p>{play.song.artist}</p>
                            </div>

                            <div className="play-count">
                                <span>PLAYS</span>
                                <strong>{play.count}</strong>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
);

}