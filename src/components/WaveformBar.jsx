import { useEffect, useRef } from "react"
import { useDecks } from "../context/DeckContext"

export default function Waveform({ playing, bpm }) {
  const canvasRef = useRef(null)
  const { beatPulse } = useDecks()

  useEffect(() => {
    const c = canvasRef.current
    const ctx = c.getContext("2d")
    ctx.clearRect(0, 0, c.width, c.height)

    const bars = 48
    const beat = (beatPulse % bars)

    for (let i = 0; i < bars; i++) {
      const h = Math.abs(Math.sin((i + beat) / bars * Math.PI)) * c.height
      ctx.fillStyle = i === Math.floor(bars / 2)
        ? "#ff2d6d"
        : "#00e5ff"
      ctx.fillRect(i * 8, c.height - h, 6, h)
    }
  }, [beatPulse, bpm, playing])

  return <canvas ref={canvasRef} width={400} height={80} />
}
