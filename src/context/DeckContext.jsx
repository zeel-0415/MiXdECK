import { createContext, useContext, useRef, useState, useEffect } from "react"

const DeckContext = createContext()

export function DeckProvider({ children }) {
  const deckA = useRef(null)
  const deckB = useRef(null)

  const [gainA, setGainA] = useState(100)
  const [gainB, setGainB] = useState(100)
  const [cross, setCross] = useState(50)
  const [master, setMaster] = useState(100)

  const [vuA, setVuA] = useState(0)
  const [vuB, setVuB] = useState(0)

  const applyMix = () => {
    const a = deckA.current
    const b = deckB.current

    if (!a && !b) return

    const x = cross / 100
    const mixA = Math.cos(x * Math.PI * 0.5)
    const mixB = Math.cos((1 - x) * Math.PI * 0.5)

    if (a && a.getPlayerState && a.getPlayerState() > 0) {
      try {
        const v = Math.round(gainA * mixA * (master / 100))
        a.setVolume(v)
        setVuA(v)
      } catch {}
    }

    if (b && b.getPlayerState && b.getPlayerState() > 0) {
      try {
        const v = Math.round(gainB * mixB * (master / 100))
        b.setVolume(v)
        setVuB(v)
      } catch {}
    }
  }

  useEffect(() => {
    applyMix()
  }, [gainA, gainB, cross, master])

  return (
    <DeckContext.Provider
      value={{
        deckA,
        deckB,
        gainA,
        gainB,
        setGainA,
        setGainB,
        cross,
        setCross,
        master,
        setMaster,
        vuA,
        vuB,
        applyMix
      }}
    >
      {children}
    </DeckContext.Provider>
  )
}

export function useDecks() {
  return useContext(DeckContext)
}
