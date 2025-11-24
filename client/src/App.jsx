import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./login";
import SignUp from "./signup";
import { ToastContainer } from "react-toastify";
import Realestate from "./real-estate";


function App() {
  return(
<div>
  
  <ToastContainer />
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/realestate" element={<Realestate />} />
    </Routes>
  </BrowserRouter>
</div>
)}
export default App;