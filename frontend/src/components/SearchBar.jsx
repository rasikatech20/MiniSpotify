import {useState,useEffect} from "react"
import axios from "axios"
import {useParams} from "react-router-dom"
import "../style/SearchBar.css"
import api from "../api.js"

export default function SearchBar({ onSongAdded ,setCurrSong}){
    const [search,setSearch]=useState("");
    const [songs,setSongs] =useState([]);
    const [msg,setMsg] =useState("");
    const [add,setAdd]=useState("");
    const {id}=useParams();
    const [liked,setLiked]=useState([]);

    async function Search(keyword){
        try{
            const response= await api.get(`/songs/search/${encodeURIComponent(keyword)}`);
            setSongs(response.data);
            setMsg("Results");
        }
        catch(Error){
            setSongs([]);
            setMsg("No such Song/Artist found!");
        }
    }
    async function alreadyLiked(){
        const arr = await Promise.all(
            songs.map(async (song) => {
                try{
                    const url=`/users/${id}/alreadyLiked/${song._id}`;
                    await api.get(url);
                    return true;
                }
                catch(Error){
                    return false;
                }
            })
        );
        setLiked(arr);
    }
    async function removeFromLiked(s){
        try{
            const url=`/users/${id}/deleteFromLiked/${s}`;
            const response=await api.delete(url);
            onSongAdded();
            await alreadyLiked();
        }
        catch(Error){
            console.log(Error);
        }
    }
    async function AddToLiked(sid){
        try{
            const response= await api.post(`/users/${id}/addToLiked/${sid}`);
            setAdd(response.data.message);
            onSongAdded();
            await alreadyLiked();
        }
        catch(Error){
           if(Error.response)
                setAdd(Error.response.data.message);
        }
    }
    useEffect(()=>{(alreadyLiked())},[songs]);
    return (
        <div className="search-result">
            <div className="search-bar">
                <span className="search-icon">⌕</span>
                <input
                    type="text"
                    placeholder="What do you want to play?"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        if (e.target.value.trim() !== "") {
                            Search(e.target.value);
                        } else {
                            setSongs([]);
                            setMsg("");
                            setAdd("");
                        }
                    }}
                />
                <span className="search-shortcut">/</span>
            </div>
            {(songs.length > 0 || (search.trim() !== "" && msg !== "")) && (
                <div className="search-dropdown">
                    <div className="search-page">
                            {
                                songs.length!=0 && msg && (
                                    songs.map((s,index) => (
                                        <div className="song-card" key={s._id} onClick={() => {
                                                                                    setCurrSong(s);
                                                                                    setSearch("");
                                                                                    setSongs([]);
                                                                                    setMsg("");
                                                                                    setAdd("");
                                                                                }}>
                                            <img src={s.imageURL} alt="song pic" />
                                            <div className="specific">
                                                <p>{s.songName}</p>
                                                <p>{s.artist}</p>
                                            </div>
                                            {!liked[index] && <button onClick={(e)=>{
                                                e.stopPropagation();
                                                AddToLiked(s._id)}}>♡︎</button>}
                                            {liked[index] && <button onClick={(e)=>{
                                                e.stopPropagation();
                                                removeFromLiked(s._id)}}>❤︎</button>}
                                        </div>
                                    ))
                                )
                            }
                            {
                                songs.length==0 && search!="" && msg && (
                                    <div className="not-found">
                                        <p>{msg}</p>
                                    </div>
                                )
                            }
                    </div>
                    {
                        add!="" && search!="" && (
                            <div className="liked">
                                <p>{add}</p>
                            </div>
                        )
                    }
                </div>
            )}
        </div>
    );
}