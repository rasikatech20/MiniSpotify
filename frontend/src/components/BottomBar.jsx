import {useState,useEffect} from "react"
import "../style/BottomBar.css"

export default function BottomBar({s}){
    const [song,setSong]=useState("");
    useEffect(()=>{setSong(s)},[s]);

    return (
        <div>
            {song=="" && (
                <h4>No Current Song Playing</h4>
            )}
            {song && (
                <div className="song-card">
                    <img src={song.imageURL} alt="song pic" />
                    <div className="specific">
                        <p>{song.songName}</p>
                        <p>{song.artist}</p>
                    </div>
                    <button>❤︎</button>
                </div>
            )}
            {song && (
                <div className="curr-song">
                    <audio
                        src={song.songURL}
                        controls
                        autoPlay
                    />
                </div>
            )}
        </div>
    );
}