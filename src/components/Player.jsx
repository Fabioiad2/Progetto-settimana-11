import { useEffect, useRef, useState } from "react"
import { Button, Form } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import {
  FaRandom,
  FaStepBackward,
  FaStepForward,
  FaRedoAlt,
  FaPlayCircle,
  FaPauseCircle,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa"
import { next, prev, togglePlay, toggleRepeat, toggleShuffle } from "../redux/playerSlice"
import { addRecent } from "../redux/recentSlice"
import "./Player.css"

const formatTime = (s) => {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${String(sec).padStart(2, "0")}`
}

function Player() {
  const dispatch = useDispatch()
  const { queue, index, isPlaying, repeat, shuffle } = useSelector((s) => s.player)
  const song = queue[index]
  const audioRef = useRef(null)
  const lastRecentIdRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.6)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    if (isPlaying) {
      audio.play().catch(() => {})
      if (lastRecentIdRef.current !== song.id) {
        lastRecentIdRef.current = song.id
        dispatch(addRecent(song))
      }
    } else {
      audio.pause()
    }
  }, [song, isPlaying, dispatch])

  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  const onEnded = () => {
    if (repeat) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
    } else {
      dispatch(next())
    }
  }

  const seek = (e) => {
    const value = Number(e.target.value)
    audioRef.current.currentTime = value
    setCurrentTime(value)
  }

  const max = duration || 30
  const progressPct = (currentTime / max) * 100

  return (
    <footer className="app-player">
      <audio
        ref={audioRef}
        src={song?.preview}
        onLoadStart={() => {
          setCurrentTime(0)
          setDuration(0)
        }}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={onEnded}
      />

      <div className="pl-song">
        {song && (
          <>
            <img src={song.album?.cover} alt="" />
            <div className="pl-song-info">
              <strong>{song.title}</strong>
              <small>{song.artist?.name}</small>
            </div>
          </>
        )}
      </div>

      <div className="pl-controls">
        <div className="pl-buttons">
          <Button
            variant="link"
            aria-label="Shuffle"
            aria-pressed={shuffle}
            className={shuffle ? "pl-active" : ""}
            onClick={() => dispatch(toggleShuffle())}
          >
            <FaRandom />
          </Button>
          <Button variant="link" aria-label="Precedente" onClick={() => dispatch(prev())}>
            <FaStepBackward />
          </Button>
          <Button
            variant="link"
            className="pl-play"
            aria-label="Play/Pausa"
            onClick={() => dispatch(togglePlay())}
          >
            {isPlaying ? <FaPauseCircle /> : <FaPlayCircle />}
          </Button>
          <Button variant="link" aria-label="Successivo" onClick={() => dispatch(next())}>
            <FaStepForward />
          </Button>
          <Button
            variant="link"
            aria-label="Ripeti"
            className={repeat ? "pl-active" : ""}
            onClick={() => dispatch(toggleRepeat())}
          >
            <FaRedoAlt />
          </Button>
        </div>
        <div className="pl-progress">
          <span>{formatTime(currentTime)}</span>
          <Form.Range
            className="pl-range"
            min={0}
            max={max}
            step={0.01}
            value={currentTime}
            disabled={!song}
            onChange={seek}
            style={{ "--fill": `${progressPct}%` }}
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="pl-volume">
        {volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
        <Form.Range
          className="pl-range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          style={{ "--fill": `${volume * 100}%` }}
        />
      </div>
    
    </footer>
  )
}

export default Player
