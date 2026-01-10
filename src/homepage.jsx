import {Routes, Route} from "react-router-dom";
import Create from "./components/create";
import Landing from "./components/landing";
import Login from "./components/login";
import Register from "./components/register";
export default function Homepage() {
  return (
    <>
    <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/create-blog" element={<Create/>}/>
        <Route path="/register" element={<Register/>}/>
    </Routes>
    </>
  )
}

