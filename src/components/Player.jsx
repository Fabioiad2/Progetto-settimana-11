import { Button, ProgressBar } from "react-bootstrap"
import { FaRandom, FaStepBackward, FaStepForward, FaRedoAlt, FaPlayCircle } from "react-icons/fa"

function Player() {
  return (
    <footer className="app-player">
      <div className="pl-controls">
        <div className="pl-buttons">
          <Button variant="link" aria-label="Shuffle"><FaRandom /></Button>
          <Button variant="link" aria-label="Precedente"><FaStepBackward /></Button>
          <Button variant="link" className="pl-play" aria-label="Play"><FaPlayCircle /></Button>
          <Button variant="link" aria-label="Successivo"><FaStepForward /></Button>
          <Button variant="link" aria-label="Ripeti"><FaRedoAlt /></Button>
        </div>
        <div className="pl-progress">
          <span>0:00</span>
          <ProgressBar now={0} />
          <span>0:00</span>
        </div>
      </div>
      <div className="pl-volume">
        <ProgressBar now={60} />
      </div>
    </footer>
  )
}

export default Player
