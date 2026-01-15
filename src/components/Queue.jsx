import { useState } from "react"
import { extractVideoId } from "../utils/youtube"

export default function Queue({ queue, setQueue, onLoad }) {
  const [input, setInput] = useState("")

  const addToQueue = () => {
    const id = extractVideoId(input.trim())
    if (!id || queue.includes(id) || queue.length >= 3) return
    setQueue((q) => [...q, id])
    setInput("")
  }

  return (
    <div className="queue-bar">
      <div className="queue-header">
        QUEUE <span>{queue.length}/3</span>
      </div>

      <div className="queue-input">
        <input
          value={input}
          placeholder="Paste YouTube URL"
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addToQueue}>＋</button>
      </div>

      {queue.length === 0 && <div className="queue-empty">NO TRACKS</div>}

      {queue.map((id, i) => (
        <div key={id} className="queue-track">
          <span>{i + 1}</span>
          <div className="queue-actions">
            <button onClick={() => onLoad(id, "A")}>A</button>
            <button onClick={() => onLoad(id, "B")}>B</button>
          </div>
        </div>
      ))}
    </div>
  )
}
