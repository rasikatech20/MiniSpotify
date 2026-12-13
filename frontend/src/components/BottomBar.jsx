
import "../style/BottomBar.css"

export default function BottomBar({ s }) {
    return (
        <div className="bottom-player-content">
            {!s && (
                <h4>No Current Song Playing</h4>
            )}

            {s && (
                <>
                    <div className="song-card">
                        <img src={s.imageURL} alt="song pic" />

                        <div className="specific">
                            <p>{s.songName}</p>
                            <p>{s.artist}</p>
                        </div>

                        <button>❤︎</button>
                    </div>

                    <div className="curr-song">
                        <audio
                            src={s.songURL}
                            controls
                            autoPlay
                        />
                    </div>
                </>
            )}
        </div>
    )
}
