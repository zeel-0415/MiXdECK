import { useEffect, useRef } from "react"

export default function Waveform({ playing, bpm }) {
  const canvasRef = useRef()

  useEffect(() => {
    const c = canvasRef.current
    const ctx = c.getContext("2d")
    let offset = 0
    let raf

    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height)

      const speed = bpm / 120

      for (let x = 0; x < c.width; x++) {
        const y1 = c.height / 2 + Math.sin((x + offset) * 0.04) * 20
        const y2 = c.height / 2 + Math.cos((x + offset) * 0.04) * 20

        ctx.strokeStyle = "#00e5ff"
        ctx.beginPath()
        ctx.moveTo(x, c.height / 2)
        ctx.lineTo(x, y1)
        ctx.stroke()

        ctx.strokeStyle = "#ff2d6d"
        ctx.beginPath()
        ctx.moveTo(x, c.height / 2)
        ctx.lineTo(x, y2)
        ctx.stroke()
      }

      if (playing) offset += 2 * speed
      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(raf)
  }, [playing, bpm])

  return <canvas ref={canvasRef} width="320" height="80" />
}
