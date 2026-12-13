
import LeftBar from "../components/LeftBar.jsx"
import SearchBar from "../components/SearchBar.jsx"
import LogOut from "../components/LogOut.jsx"
import CurrentSongBar from "../components/CurrentSongBar.jsx"
import BottomBar from "../components/BottomBar.jsx"
import MainBar from "../components/MainBar.jsx"
import RecentSongs from "../components/RecentSongs.jsx"
import "../style/App.css"

import { useState, useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import api from "../api.js"

export default function App() {
    const [refresh, setRefresh] = useState(0)
    const { id } = useParams()
    const [user, setUser] = useState("")
    const [currSong, setCurrSong] = useState("")
    const [activeDrawer, setActiveDrawer] = useState(null)
    const [recentRefresh, setRecentRefresh] = useState(0);

    const touchStart = useRef(null)

    async function getUsername() {
        const response = await api.get(`/users/${id}/getUsername`)
        setUser(response.data.username)
    }

    async function incCurrent() {
        try {
            if (!currSong?._id) return

            const response = await api.patch(
                `/users/${id}/current/${currSong._id}`
            )

            console.log(response)
        }
        catch (Error) {
            console.log(Error)
        }
    }

    useEffect(() => {
        getUsername()
    }, [])

    useEffect(() => {
        incCurrent()
    }, [currSong])

    function handleTouchStart(e) {
        const touch = e.touches[0]

        touchStart.current = {
            x: touch.clientX,
            y: touch.clientY
        }
    }

    function handleTouchEnd(e) {
        if (!touchStart.current || window.innerWidth > 600) return

        const touch = e.changedTouches[0]

        const deltaX = touch.clientX - touchStart.current.x
        const deltaY = touch.clientY - touchStart.current.y

        if (Math.abs(deltaX) < 65 || Math.abs(deltaX) < Math.abs(deltaY)) {
            touchStart.current = null
            return
        }

        if (activeDrawer === "left" && deltaX < -65) {
            setActiveDrawer(null)
        }
        else if (activeDrawer === "right" && deltaX > 65) {
            setActiveDrawer(null)
        }
        else if (!activeDrawer && touchStart.current.x < 30 && deltaX > 65) {
            setActiveDrawer("left")
        }
        else if (
            !activeDrawer &&
            touchStart.current.x > window.innerWidth - 30 &&
            deltaX < -65
        ) {
            setActiveDrawer("right")
        }

        touchStart.current = null
    }

    return (
        <div
            className="app"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className="header">
                <img src="/MiniSpotifyLogo.png" alt="minispotify logo" />
                <h4>MiniSpotify</h4>

                <div className="search-wrapper">
                    <SearchBar
                        onSongAdded={() => setRefresh(prev => prev + 1)}
                        setCurrSong={setCurrSong}
                    />
                </div>

                <div className="welcome-box">
                    <h4>Welcome {user}!</h4>
                    <p>Get Ready To Feel Emotions</p>
                </div>
            </div>
            <div className="mobile-drawer-controls">
                <button onClick={() => setActiveDrawer("left")}>
                    ♡ Your Library
                </button>

                <button onClick={() => setActiveDrawer("right")}>
                    ♫ Now Playing
                </button>
            </div>
            <div className="dashboard-body">
                <div className={`left-section ${activeDrawer === "left" ? "drawer-open" : ""}`}>
                    <LeftBar
                        refresh={refresh}
                        setCurrSong={setCurrSong}
                        onClose={() => setActiveDrawer(null)}
                    />
                </div>

                <div className="mainbar">
                    <MainBar
                        s={currSong}
                        setCurrent={setCurrSong}
                    />

                    <RecentSongs
                        s={currSong}
                        setCurrSong={setCurrSong}
                        refresh={recentRefresh}
                    />
                </div>

                <div className={`current-song ${activeDrawer === "right" ? "drawer-open" : ""}`}>
                    <CurrentSongBar s={currSong} onRecentUpdated={() => setRecentRefresh(prev => prev + 1)}/>
                </div>
            </div>

            {activeDrawer && (
                <div
                    className="drawer-overlay"
                    onClick={() => setActiveDrawer(null)}
                />
            )}

            <div className="bottom-bar">
                <BottomBar s={currSong} />
                <div className="bottom-logout">
                    <LogOut />
                </div>
            </div>
        </div>
    )
}
