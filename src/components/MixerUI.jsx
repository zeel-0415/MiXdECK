import { useDecks } from "../context/DeckContext"

export default function MixerUI() {
  const { cross, setCross, master, setMaster, vuA, vuB } = useDecks()

  return (
    <div className="mixer-ui">
      <h3 className="mixer-title">MIXER</h3>

      <div className="mixer-master-box">
        <div className="vu-wrapper">
          <div className="vu">
            <div className="vu-fill" style={{ height: `${vuA}%` }} />
          </div>
          <div className="vu">
            <div className="vu-fill" style={{ height: `${vuB}%` }} />
          </div>
        </div>

        <label>MASTER</label>
        <input
          type="range"
          min="0"
          max="100"
          value={master}
          onChange={(e) => setMaster(+e.target.value)}
        />
      </div>

      <div className="crossfader-box">
        <label>CROSSFADER</label>
        <input
          type="range"
          min="0"
          max="100"
          value={cross}
          onChange={(e) => {
            let v = Number(e.target.value)
            if (v > 47 && v < 53) v = 50
            setCross(v)
          }}
        />
      </div>

      <div className={`live-indicator ${vuA > 5 || vuB > 5 ? "live-on" : ""}`}>
        LIVE
      </div>
    </div>
  )
}
