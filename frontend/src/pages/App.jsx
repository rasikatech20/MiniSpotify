import LeftBar from "../components/LeftBar.jsx"
import SearchBar from "../components/SearchBar.jsx"
import LogOut from "../components/LogOut.jsx"
import CurrentSongBar from "../components/CurrentSongBar.jsx"
import BottomBar from "../components/BottomBar.jsx"
import MainBar from "../components/MainBar.jsx"
import RecentSongs from "../components/RecentSongs.jsx"
import "../style/App.css"
import {useState,useEffect} from "react"
import {useParams} from "react-router-dom"
import axios  from "axios"

export default function App(){
    const [refresh,setRefresh]=useState(0);
    const {id}=useParams();
    const [user,setUser]=useState("");
    const [currSong,setCurrSong]=useState("");

    async function getUsername(){
        const response=await axios.get(`http://localhost:5000/api/users/${id}/getUsername`);
        setUser(response.data.username);
    }
    async function incCurrent(){
        try{
            if (!currSong?._id) return;
            const response=await axios.patch(`http://localhost:5000/api/users/${id}/current/${currSong._id}`);
            console.log(response);
        }
        catch(Error){
            console.log(Error);
        }
    }
    useEffect(()=>{getUsername()},[]);
    useEffect(()=>{
        incCurrent();
    },[currSong]);
    return (
        <div className="app">
            <div className="header">
                <img src="/MiniSpotifyLogo.png" alt="minispotify logo"></img>
                <h4>MiniSpotify</h4>
                <div className="search-wrapper">
                    <SearchBar onSongAdded={() => setRefresh(prev => prev + 1)} setCurrSong={setCurrSong}/>
                </div>
                <div className="welcome-box">
                    <h4>Welcome {user}!</h4>
                    <p>Get Ready To Feel Emotions</p>
                </div>
            </div>
            
            <div className="dashboard-body">
                <div className="left-section">
                    <LeftBar refresh={refresh} setCurrSong={setCurrSong}/>
                </div>
                <div className="mainbar">
                    <MainBar s={currSong} setCurrent={setCurrSong}/>
                    <RecentSongs s={currSong} setCurrSong={setCurrSong}/>
                </div>
                <div className="current-song">
                    <CurrentSongBar s={currSong} />
                </div>
            </div>
            <div className="bottom-bar">
                <BottomBar s={currSong}/>
            </div>
            <div className="logOut">
                <LogOut />
            </div>
        </div>
    );
}