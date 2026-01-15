import { useEffect, useRef } from "react"

const videos = [
  "/visuals/v1.mp4",
  "/visuals/v2.mp4",
  
]

export default function WaveformVideo({ trigger }) {
  const ref = useRef()

  useEffect(() => {
    if (!ref.current) return
    ref.current.src = videos[Math.floor(Math.random() * videos.length)]
    ref.current.play()
  }, [trigger])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      className="waveform-video"
    />
  )
}
