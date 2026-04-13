import { BrowserRouter, Routes, Route } from "react-router-dom";
import Settings from "./pages/Settings";
import Price from "./pages/Price";
import Home from "./pages/Home";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import History from "./pages/History";

function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/price" element={<Price/>}/>
        <Route path="/payment" element={<Payment/>}/>
        <Route path="/success" element={<Success/>}/>
        <Route path="/history" element={<History/>}/> 
      </Routes>
    </BrowserRouter>
  )
}

export default App;