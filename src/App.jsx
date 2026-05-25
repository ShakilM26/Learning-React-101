
import './App.css'
import Welcome from "./components.jsx"
import Greet from "./props.jsx"
import Counter from "./state.jsx"
import GetUsers from "./API/api.jsx"

function App() {
  return (
    <>
    <Welcome />
    <br />
    <GetUsers />
    </>
  )
}

export default App;