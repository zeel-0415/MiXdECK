import { useEffect, useRef, useState } from "react"
import YouTube from "react-youtube"
import { extractVideoId } from "../utils/youtube"
import { useDecks } from "../context/DeckContext"
import DeckWaveformVideo from "./DeckWaveFormVideo"

export default function DeckUI({ side, externalVideoId, onTrackEnd }) {
  const inputRef = useRef(null)
  const playerRef = useRef(null)
  const endedRef = useRef(false)

  const { deckA, deckB, setGainA, setGainB, applyMix } = useDecks()

  const [videoId, setVideoId] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [gain, setGain] = useState(100)
  const [bpm, setBpm] = useState(120)
  const [remaining, setRemaining] = useState(null)
  const [cueBlink, setCueBlink] = useState(false)

  const assignDeck = (p) => (side === "A" ? (deckA.current = p) : (deckB.current = p))

  useEffect(() => {
    if (externalVideoId && externalVideoId !== videoId) {
      endedRef.current = false
      setVideoId(externalVideoId)
      setPlaying(false)
      setRemaining(null)
      try { playerRef.current?.stopVideo() } catch {}
    }
  }, [externalVideoId])

  useEffect(() => {
    if (!playerRef.current || !playing) return
    const t = setInterval(() => {
      try {
        const d = playerRef.current.getDuration()
        const c = playerRef.current.getCurrentTime()
        if (d && c) setRemaining(Math.floor(d - c))
      } catch {}
    }, 1000)
    return () => clearInterval(t)
  }, [playing])

  const togglePlay = () => {
    if (!playerRef.current) return
    playing ? playerRef.current.pauseVideo() : playerRef.current.playVideo()
  }

  const cueTrack = () => {
    if (!playerRef.current) return
    setCueBlink(true)
    setTimeout(() => setCueBlink(false), 200)

    try {
      playerRef.current.mute()
      playerRef.current.seekTo(0)
      playerRef.current.playVideo()
      setTimeout(() => {
        playerRef.current.pauseVideo()
        playerRef.current.unMute()
        applyMix()
      }, 400)
    } catch {}
  }

  const changeGain = (v) => {
    setGain(v)
    side === "A" ? setGainA(v) : setGainB(v)
    requestAnimationFrame(applyMix)
  }

  return (
    <div className={`deck-ui ${playing ? "active-deck" : ""}`}>
      <h3>DECK {side}</h3>

      <div className="deck-lcd">
        <input ref={inputRef} placeholder="YouTube URL" />
        <button onClick={() => setVideoId(extractVideoId(inputRef.current.value))}>
          LOAD
        </button>
      </div>

      {videoId && (
        <>
          <YouTube
            videoId={videoId}
            opts={{ height: 0, width: 0, playerVars: { autoplay: 1, mute: 1 } }}
            onReady={(e) => {
              playerRef.current = e.target
              assignDeck(e.target)
              try { e.target.playVideo() } catch {}
              setTimeout(() => {
                e.target.unMute()
                applyMix()
              }, 300)
            }}
            onStateChange={(e) => {
              if (e.data === 1) setPlaying(true)
              if (e.data === 2) setPlaying(false)
              if (e.data === 3) {
                setTimeout(() => {
                  try { e.target.playVideo(); applyMix() } catch {}
                }, 1200)
              }
              if (e.data === 0 && !endedRef.current) {
                endedRef.current = true
                setPlaying(false)
                onTrackEnd?.(side)
              }
            }}
          />

          <DeckWaveformVideo side={side} playing={playing} />

          <div className={`jog-wheel ${playing ? "jog-spin" : ""}`} />

          <div className="transport-row">
            <button className={`btn-play ${playing ? "play-active" : ""}`} onClick={togglePlay}>
              {playing ? "❚❚" : "▶"}
            </button>
            <button className={`btn-cue ${cueBlink ? "cue-flash" : ""}`} onClick={cueTrack}>
              CUE
            </button>
          </div>

          <div className="deck-controls">
            <label>GAIN</label>
            <input type="range" min="0" max="100" value={gain}
              onChange={(e) => changeGain(+e.target.value)}
            />
            <label>BPM</label>
            <input type="range" min="80" max="160" value={bpm}
              onChange={(e) => setBpm(+e.target.value)}
            />
          </div>

          {remaining !== null && <div className="time-remaining">⏱ {remaining}s</div>}
        </>
      )}
    </div>
  )
}
