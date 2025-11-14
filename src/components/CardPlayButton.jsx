import { Pause, Play } from "./Player.jsx";
import { usePlayerStore } from "@/store/playerStore.js";

export function CardPlayButton({ id }) {
    const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } = usePlayerStore(state => state);

    const handleClick = () => {
        if (isPlayingPlayList) {
            setIsPlaying(false);
            return;
        }

        fetch(`/api/get-info-playlist.json?id=${id}`)
            .then(res => res.json())
            .then(data => {
                const { songs, playlist } = data;
                setIsPlaying(true);
                setCurrentMusic({
                    songs, playlist, song: songs[0]
                });
            });
    };

    const isPlayingPlayList = isPlaying && currentMusic?.playlist.id === id;
    return (
        <button className="card-play-button rounded-full bg-green-500 p-4" onClick={handleClick}>
            {isPlayingPlayList ? <Pause /> : <Play />}
        </button>
    )
}