import { useState } from "react"
import DeckUI from "./components/DeckUI"
import MixerUI from "./components/MixerUI"
import Queue from "./components/Queue"
import MasterWaveform from "./components/MasterWaveform"
import "./styles.css"

export default function App() {
  const [deckAId, setDeckAId] = useState(null)
  const [deckBId, setDeckBId] = useState(null)
  const [queue, setQueue] = useState([])

  /* MANUAL LOAD FROM QUEUE */
  const loadFromQueue = (videoId, deck) => {
    setQueue((prevQueue) => {
      const remaining = prevQueue.filter((id) => id !== videoId)

      if (deck === "A") setDeckAId(videoId)
      if (deck === "B") setDeckBId(videoId)

      return remaining
    })
  }

  /* AUTO LOAD NEXT WHEN TRACK ENDS */
  const handleTrackEnd = (deck) => {
    setQueue((prevQueue) => {
      if (prevQueue.length === 0) return prevQueue

      const [next, ...rest] = prevQueue

      if (deck === "A") setDeckAId(next)
      if (deck === "B") setDeckBId(next)

      return rest
    })
  }

  return (
    <div className="device-shell">
      <div className="top-energy-bar">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <MasterWaveform />

      <div className="dj-app">
        <div className="main-section">
          <DeckUI
            side="A"
            externalVideoId={deckAId}
            onTrackEnd={handleTrackEnd}
          />

          <MixerUI />

          <DeckUI
            side="B"
            externalVideoId={deckBId}
            onTrackEnd={handleTrackEnd}
          />
        </div>

        <Queue
          queue={queue}
          setQueue={setQueue}
          onLoad={loadFromQueue}
        />
      </div>
          <footer className="dj-footer">
  <span className="footer-left">MiXdECK</span>
  <span className="footer-center">PERFORMANCE MODE</span>
  <span className="footer-right">LIVE</span>
</footer>

      
    </div>
  )
}
