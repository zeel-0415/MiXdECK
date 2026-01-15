import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { DeckProvider } from "./context/DeckContext"
import "./styles.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <DeckProvider>
    <App />
  </DeckProvider>
)
