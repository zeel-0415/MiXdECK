// components/Library.jsx
export default function Library() {
  return (
    <div className="library">
      <div className="library-header">
        <span>TRACK</span>
        <span>ARTIST</span>
        <span>BPM</span>
        <span>KEY</span>
      </div>

      {[1,2,3,4].map(i => (
        <div key={i} className="library-row">
          <span>Song {i}</span>
          <span>Artist</span>
          <span>128</span>
          <span>Am</span>
        </div>
      ))}
    </div>
  )
}
