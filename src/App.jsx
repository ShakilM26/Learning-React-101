
import './App.css'
import Welcome from "./components.jsx"
import Greet from "./props.jsx"
import Counter from "./state.jsx"
import Callback from "./Hooks/useCallback.jsx"

function App() {
  return (
    <>
    <Welcome />
    <br />
    <Callback />
    </>
  )
}

export default App;