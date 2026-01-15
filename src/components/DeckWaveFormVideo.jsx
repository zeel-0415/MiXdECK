import { useEffect, useRef } from "react"

export default function DeckWaveformVideo({ side, playing }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (playing) {
      if (video.paused) {
        video.play().catch(() => {})
      }
    } else {
      if (!video.paused) {
        video.pause()
      }
    }
  }, [playing])

  return (
    <video
      ref={videoRef}
      src={side === "A" ? "/waveforms/v1.mp4" : "/waveforms/v2.mp4"}
      muted
      loop
      playsInline
      preload="auto"
      className="waveform-video"
    />
  )
}
