import React from "react";
import { BrowserRouter, Route, Routes as Router } from "react-router-dom";
import Home from './Home.jsx';
import { About } from "./About.jsx";
import APIFetch from "./Components/API.jsx";
import Button from "./Components/Button.jsx";

function App() {

  const users = {
    name: "John Doe",
    age: 30,
  }

  const company ={
    name : "TCS",
    location : "Kochi",
  }
//   return(
//     <div>
//       <h1>Hello World</h1>
//       <h1>Welcome to this page</h1>
//       {/* <Home  user={users}/>
//       <About comp={company}/>
//       <Button /> */}
//       <APIFetch />
//       </div>
      
//   )
  return (
    <div>
      <BrowserRouter> 
      <Router>
        <Route path="/" element={<Home user={users} />} />
        <Route path="/home" element={<Home user={users} />} />
        <Route path="/home/:id" element={<Home user={users} />} />
        <Route path="/about" element={<About comp={company} />} />
        <Route path="/api" element={<APIFetch />} />
        <Route path="/button" element={<Button />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Router>
      </BrowserRouter>
    </div>
  )
}


export default App;