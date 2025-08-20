import { BrowserRouter as Router, Routes, Route,Navigate } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import TodoApp from "./components/TodoApp";
import { useState } from "react";
import { ToastContainer} from 'react-toastify';


export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [id, setId] = useState("");
  return (
    <>
    <ToastContainer/>
    <Router>
      <Routes>
        <Route path="/" element={isAuth ? <TodoApp id={id}/> : <Navigate to="/login" />}/>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setId={setId} email={email} setEmail={setEmail} setIsAuth={setIsAuth}/>} />
      </Routes>
    </Router>
    </>
  );
}
