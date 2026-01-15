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

  const assignDeck = (player) => {
    side === "A" ? (deckA.current = player) : (deckB.current = player)
  }

  /* Load from App / Queue */
  useEffect(() => {
    if (externalVideoId && externalVideoId !== videoId) {
      endedRef.current = false
      setVideoId(externalVideoId)
      setPlaying(false)
      setRemaining(null)
      playerRef.current?.stopVideo()
    }
  }, [externalVideoId])

  /* Manual load */
  const loadFromInput = () => {
    const id = extractVideoId(inputRef.current.value)
    if (!id) return alert("Invalid YouTube URL")
    endedRef.current = false
    setVideoId(id)
  }

  /* PLAY / PAUSE */
  const togglePlay = () => {
    if (!playerRef.current) return
    playing ? playerRef.current.pauseVideo() : playerRef.current.playVideo()
  }

  /* Countdown timer */
  useEffect(() => {
    if (!playerRef.current || !playing) return

    const t = setInterval(() => {
      try {
        const dur = playerRef.current.getDuration()
        const cur = playerRef.current.getCurrentTime()
        if (dur && cur) setRemaining(Math.max(0, Math.floor(dur - cur)))
      } catch {}
    }, 1000)

    return () => clearInterval(t)
  }, [playing])

  /* Gain */
  const changeGain = (v) => {
    setGain(v)
    side === "A" ? setGainA(v) : setGainB(v)
    requestAnimationFrame(applyMix)
  }

  return (
    <div className={`deck-ui ${playing ? "active-deck" : ""}`}>
      <h3>DECK {side}</h3>

      <input ref={inputRef} placeholder="YouTube URL" />
      <button onClick={loadFromInput}>LOAD</button>

      {videoId && (
        <>
          <YouTube
            key={videoId}
            videoId={videoId}
            opts={{ height: 0, width: 0, playerVars: { autoplay: 1 } }}
            onReady={(e) => {
              playerRef.current = e.target
              assignDeck(e.target)
              e.target.playVideo()
              applyMix()
            }}
            onStateChange={(e) => {
              const p = e.target

              if (e.data === 1) {
                setPlaying(true)
                applyMix()
              }

              if (e.data === 2) setPlaying(false)

              if (e.data === 3) {
                setTimeout(() => p.playVideo(), 1200)
              }

              if (e.data === 0 && !endedRef.current) {
                endedRef.current = true
                setPlaying(false)
                onTrackEnd?.(side)
              }
            }}
          />

          {/* WAVEFORM */}
          <DeckWaveformVideo side={side} playing={playing} />

          {/* JOG */}
          <div className="jog-wheel" onClick={togglePlay}>
            <div className="jog-inner" />
          </div>

          {/* TRANSPORT BUTTONS */}
          <div className="transport-row">
            <button
              className={`btn-play ${playing ? "play-active" : ""}`}
              onClick={togglePlay}
            >
              ▶
            </button>

            <button className="btn-cue">CUE</button>
          </div>

          <label>GAIN</label>
          <input
            type="range"
            min="0"
            max="100"
            value={gain}
            onChange={(e) => changeGain(+e.target.value)}
          />

          <label>BPM: {bpm}</label>
          <input
            type="range"
            min="80"
            max="160"
            value={bpm}
            onChange={(e) => setBpm(+e.target.value)}
          />

          {remaining !== null && (
            <div className="countdown">⏱ {remaining}s</div>
          )}
        </>
      )}
    </div>
  )
}
