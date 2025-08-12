import {Routes,Route,Navigate} from "react-router-dom";


import Register from "./pages/Register/";
import Login from "./pages/Login";
import Home from "./pages/Home";
function App() {
  return (
  
     <Routes >

      <Route path="/" element={<Register/>}/>
      <Route  path ="/login" element={<Login/>}/>
      <Route path ="/home" element={ <Home/>}/>
      <Route path="*"element ={<Navigate to = "/register"/>}/>
     </Routes>
  
  );
}

export default App






