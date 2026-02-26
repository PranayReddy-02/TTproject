import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from "./Home"
import Reg from "./reg"

function App() {
  return (
   <>
   <h1>i am app</h1>
   <BrowserRouter>
   <Routes>
    <Route path="/reg" element={<Reg/>}></Route>
    <Route path="/Home" element={<Home/>}></Route>
   </Routes>
   </BrowserRouter>
   </>
  )
}

export default App