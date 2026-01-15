export default function EQ({ eq, setEq }) {
  return (
    <div className="eq">
      {["low", "mid", "high"].map((band) => (
        <div key={band}>
          <label>{band.toUpperCase()}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={eq[band]}
            onChange={(e) =>
              setEq({ ...eq, [band]: +e.target.value })
            }
          />
        </div>
      ))}
    </div>
  )
}
