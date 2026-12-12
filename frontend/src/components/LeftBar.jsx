import axios from "axios"
import "../style/LeftBar.css"
import {useState,useEffect} from "react"
import {useParams} from "react-router-dom"

export default function LeftBar({ refresh ,setCurrSong}){
    const [likedSongs ,setLikedSongs]=useState([]);
    const {id}=useParams();
    function getSongs(){
        axios.get(`http://localhost:5000/api/users/${id}/likedSongs`).then(response=>{
            setLikedSongs(response.data);
        })
    }
    async function deleteSong(sid){
        try{
            const url= `http://localhost:5000/api/users/${id}/deleteFromLiked/${sid}`;
            await axios.delete(url);
            getSongs();
        }
        catch(Error){
            console.log("error in de-liking song");
        }
    }
    useEffect(() => {
        getSongs();
    }, [id,refresh]);
    return (
        <div className="leftbar">
            <h4 className="library-title">
                <span>☷</span> Your Library
            </h4>
            <div className="liked-card">
                <div className="liked-icon">♡</div>
                <div>
                    <h3>Liked Songs</h3>
                    <p>{likedSongs.length} songs</p>
                </div>
            </div>
            <h5 className="section-label">SAVED TRACKS</h5>
            <div className="songs-list">
                {likedSongs.map(s => (
                    <div className="song-card" key={s._id} onClick={()=>{setCurrSong(s)}}>
                        <img src={s.imageURL} alt="song pic" />

                        <div className="specific">
                            <p>{s.songName}</p>
                            <p>{s.artist}</p>
                        </div>
                        <button onClick={()=>{deleteSong(s._id)}}>❤︎</button>
                    </div>
                ))}
            </div>
            <p className="library-footer">
                Your favourites, all in one place.
            </p>
        </div>
    );
}